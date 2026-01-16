
import { GoogleGenAI, Type } from "@google/genai";
import { VideoDuration } from "../types";

export class GeminiService {
  private static getAI() {
    return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  static async generateAutoNegative(positivePrompt: string, category: string = 'general') {
    const ai = this.getAI();
    let instruction = "";
    
    switch(category) {
      case 'anatomy':
        instruction = "Foque especificamente em evitar erros anatômicos como membros extras, mãos mal formadas ou características faciais distorcidas.";
        break;
      case 'technical':
        instruction = "Foque especificamente em problemas de qualidade técnica como artefatos de compressão, borrão de movimento, superexposição e baixa resolução.";
        break;
      case 'style':
        instruction = "Foque especificamente em evitar elementos que contradigam ou arruínem a estética dos estilos escolhidos (ex: se for futurista, evite elementos medievais).";
        break;
      case 'cleanliness':
        instruction = "Foque especificamente em remover elementos não artísticos como texto, marcas d'água, assinaturas, logotipos e bordas.";
        break;
      case 'smart':
        instruction = "Analise o prompt positivo e sugira negativos 'inteligentes' que contrastam com o tema para aumentar a nitidez e o foco no assunto principal, evitando clichês visuais indesejados.";
        break;
      default:
        instruction = "Forneça uma lista equilibrada de palavras-chave negativas para garantir alta qualidade geral.";
    }

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Analise este prompt positivo para geração de imagens: "${positivePrompt}". 
        ${instruction} 
        Gere uma lista de 10 a 15 palavras-chave negativas em INGLÊS, separadas por vírgula, que ajudarão a purificar o resultado final. 
        Não inclua explicações, apenas os termos.`,
      });
      return response.text.trim();
    } catch (e) {
      console.error("Auto negative generation error:", e);
      return null;
    }
  }

  static async analyzePrompt(prompt: string) {
    const ai = this.getAI();
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyse the quality of this image generation prompt and return a JSON object with a score (0-100) and 3 short suggestions for improvement: "${prompt}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER },
            suggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["score", "suggestions"]
        }
      }
    });
    
    return JSON.parse(response.text);
  }

  static async describeVisual(base64Data: string, mimeType: string) {
    const ai = this.getAI();
    try {
      const base64Only = base64Data.includes(',') ? base64Data.split(',')[1] : base64Data;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: {
          parts: [
            { inlineData: { data: base64Only, mimeType } },
            { text: "Analyze this visual content deeply. Extract the core subject, artistic styles, lighting, and composition. Return a JSON object with 'subject', 'styles' (array of strings), and a 'fullPrompt' string that combines everything perfectly for a high-quality AI generator." }
          ]
        },
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              subject: { type: Type.STRING },
              styles: { type: Type.ARRAY, items: { type: Type.STRING } },
              fullPrompt: { type: Type.STRING }
            },
            required: ["subject", "styles", "fullPrompt"]
          }
        }
      });
      
      const text = response.text;
      if (!text) throw new Error("IA retornou resposta vazia");
      return JSON.parse(text);
    } catch (e) {
      console.error("Vision analysis error details:", e);
      throw e;
    }
  }

  static async generateImageRef(prompt: string, negativePrompt: string = '', aspectRatio: string, count: number = 1, usePro: boolean = false): Promise<string[]> {
    const ai = this.getAI();
    const model = usePro ? 'gemini-3-pro-image-preview' : 'gemini-2.5-flash-image';
    
    let textPart = `Positive prompt: ${prompt}.`;
    if (negativePrompt) {
      textPart += ` Negative prompt (exclude these elements): ${negativePrompt}.`;
    }
    textPart += ` Aspect ratio: ${aspectRatio}.`;

    const generateSingle = async (seedOffset: number) => {
      try {
        const config: any = {
          imageConfig: {
            aspectRatio: (aspectRatio as any) || "1:1"
          }
        };

        if (usePro) {
          config.imageConfig.imageSize = "1K";
        }

        const response = await ai.models.generateContent({
          model,
          contents: {
            parts: [{ text: textPart + (count > 1 ? ` Variation ${seedOffset + 1}` : '') }],
          },
          config
        });

        for (const part of response.candidates?.[0]?.content?.parts || []) {
          if (part.inlineData) {
            return `data:image/png;base64,${part.inlineData.data}`;
          }
        }
        return null;
      } catch (e) {
        console.error("Single image generation error:", e);
        return null;
      }
    };

    const results = await Promise.all(Array.from({ length: count }).map((_, i) => generateSingle(i)));
    return results.filter((img): img is string => img !== null);
  }

  static async editImage(base64Image: string, instruction: string) {
    const ai = this.getAI();
    const [mimeInfo, data] = base64Image.split(',');
    const mimeType = mimeInfo.match(/:(.*?);/)?.[1] || 'image/png';
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { inlineData: { data, mimeType } },
          { text: instruction }
        ]
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
    return null;
  }

  static async generateVideo(
    prompt: string, 
    aspectRatio: '16:9' | '9:16', 
    imageBase64?: string, 
    duration: VideoDuration = 'short',
    onStatusChange?: (status: string) => void
  ) {
    const ai = this.getAI();
    
    onStatusChange?.('Gerando clipe inicial (~6s)...');
    const initialConfig: any = {
      numberOfVideos: 1,
      resolution: '720p',
      aspectRatio
    };

    let initialPayload: any = {
      model: duration === 'long' ? 'veo-3.1-generate-preview' : 'veo-3.1-fast-generate-preview',
      prompt,
      config: initialConfig
    };

    if (imageBase64) {
      const [mimeInfo, data] = imageBase64.split(',');
      initialPayload.image = {
        imageBytes: data,
        mimeType: mimeInfo.match(/:(.*?);/)?.[1] || 'image/png'
      };
    }

    let operation = await ai.models.generateVideos(initialPayload);
    
    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 8000));
      operation = await ai.operations.getVideosOperation({ operation });
    }

    let finalVideoData = operation.response?.generatedVideos?.[0]?.video;

    if (duration === 'long' && finalVideoData) {
      const extensionSteps = 3;
      for (let i = 0; i < extensionSteps; i++) {
        onStatusChange?.(`Estendendo vídeo (Passo ${i + 1} de ${extensionSteps})...`);
        
        let extendOp = await ai.models.generateVideos({
          model: 'veo-3.1-generate-preview',
          prompt: `continue: ${prompt}`,
          video: finalVideoData,
          config: {
            numberOfVideos: 1,
            resolution: '720p',
            aspectRatio
          }
        });

        while (!extendOp.done) {
          await new Promise(resolve => setTimeout(resolve, 8000));
          extendOp = await ai.operations.getVideosOperation({ operation: extendOp });
        }
        
        finalVideoData = extendOp.response?.generatedVideos?.[0]?.video;
      }
    }

    if (!finalVideoData?.uri) throw new Error("Falha ao obter URI do vídeo");

    onStatusChange?.('Finalizando download...');
    const downloadLink = finalVideoData.uri;
    const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
    const blob = await response.blob();
    return URL.createObjectURL(blob);
  }
}
