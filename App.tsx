
import { useState, useEffect, useMemo, useRef } from 'react';
import { CATEGORIES, ASPECT_RATIOS, NEGATIVE_DEFAULT, NEGATIVE_CATEGORIES, READY_MODES } from './constants';
import { HistoryItem, AspectRatio, SavedPrompt } from './types';
import { GeminiService } from './services/geminiService';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'builder' | 'editor' | 'vision'>('builder');
  const [sidebarTab, setSidebarTab] = useState<'history' | 'favorites' | 'prompts'>('history');
  const [activeStyleCategory, setActiveStyleCategory] = useState(0);
  const [styleSearchQuery, setStyleSearchQuery] = useState('');
  const [showPresetsModal, setShowPresetsModal] = useState(false);
  const [fullscreenMedia, setFullscreenMedia] = useState<string | null>(null);
  
  const [subject, setSubject] = useState('');
  const [negativePrompt, setNegativePrompt] = useState(NEGATIVE_DEFAULT);
  const [selectedStyles, setSelectedStyles] = useState<string[]>([]);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
  const [imageCount, setImageCount] = useState<number>(1);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [savedPrompts, setSavedPrompts] = useState<SavedPrompt[]>([]);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isAutoGeneratingNegative, setIsAutoGeneratingNegative] = useState<string | null>(null);
  const [generationStatus, setGenerationStatus] = useState('');
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);
  const [copySuccess, setCopySuccess] = useState(false);
  const [savePromptSuccess, setSavePromptSuccess] = useState(false);
  
  const [promptScore, setPromptScore] = useState<{score: number, suggestions: string[]} | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Editor State
  const [editorSourceImage, setEditorSourceImage] = useState<string | null>(null);
  const [editorInstructions, setEditorInstructions] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  
  // Vision Decoder State
  const [visionFile, setVisionFile] = useState<{data: string, type: string} | null>(null);
  const [isDecoding, setIsDecoding] = useState(false);
  const [decodedResult, setDecodedResult] = useState<{subject: string, styles: string[], fullPrompt: string} | null>(null);

  const editorUploadRef = useRef<HTMLInputElement>(null);
  const visionUploadRef = useRef<HTMLInputElement>(null);

  const finalPrompt = useMemo(() => {
    const parts = [subject, ...selectedStyles];
    return parts.filter(Boolean).join(', ');
  }, [subject, selectedStyles]);

  const filteredStyleItems = useMemo(() => {
    const items = CATEGORIES[activeStyleCategory].items;
    if (!styleSearchQuery) return items;
    return items.filter(item => item.toLowerCase().includes(styleSearchQuery.toLowerCase()));
  }, [activeStyleCategory, styleSearchQuery]);

  useEffect(() => {
    if (finalPrompt.length < 15) {
      setPromptScore(null);
      return;
    }
    const timer = setTimeout(async () => {
      setIsAnalyzing(true);
      try {
        const result = await GeminiService.analyzePrompt(finalPrompt);
        setPromptScore(result);
      } catch (e) {
        console.error(e);
      } finally {
        setIsAnalyzing(false);
      }
    }, 1500);
    return () => clearTimeout(timer);
  }, [finalPrompt]);

  useEffect(() => {
    const savedHistory = localStorage.getItem('prompt_history');
    if (savedHistory) setHistory(JSON.parse(savedHistory));
    
    const storedPrompts = localStorage.getItem('saved_prompts');
    if (storedPrompts) setSavedPrompts(JSON.parse(storedPrompts));
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
  }, [isDarkMode]);

  const toggleStyle = (style: string) => {
    setSelectedStyles(prev => 
      prev.includes(style) ? prev.filter(s => s !== style) : [...prev, style]
    );
  };

  const applyReadyMode = (mode: typeof READY_MODES[0]) => {
    setSelectedStyles(mode.styles);
    if (!subject) setSubject(mode.label + ": ");
    setShowPresetsModal(false);
  };

  const toggleNegativeTag = (tag: string) => {
    setNegativePrompt(prev => {
      const tags = prev.split(',').map(t => t.trim()).filter(Boolean);
      const tagLower = tag.toLowerCase();
      if (tags.some(t => t.toLowerCase() === tagLower)) {
        return tags.filter(t => t.toLowerCase() !== tagLower).join(', ');
      }
      return [...tags, tag].join(', ');
    });
  };

  const copyPrompt = () => {
    if (!finalPrompt) return;
    navigator.clipboard.writeText(finalPrompt);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  const saveCurrentPrompt = () => {
    if (!subject && selectedStyles.length === 0) return;
    const newPrompt: SavedPrompt = {
      id: Date.now().toString(),
      name: subject.slice(0, 20) || 'Untitled Prompt',
      subject,
      selectedStyles,
      negativePrompt,
      aspectRatio,
      timestamp: new Date().toISOString()
    };
    const updated = [newPrompt, ...savedPrompts];
    setSavedPrompts(updated);
    localStorage.setItem('saved_prompts', JSON.stringify(updated));
    setSavePromptSuccess(true);
    setTimeout(() => setSavePromptSuccess(false), 2000);
  };

  const loadSavedPrompt = (sp: SavedPrompt | HistoryItem) => {
    const isHistory = 'prompt' in sp;
    if (isHistory) {
      const h = sp as HistoryItem;
      setSubject(h.prompt); 
      setSelectedStyles(h.selectedStyles || []);
      setNegativePrompt(h.negative);
      setAspectRatio(h.aspectRatio as AspectRatio);
    } else {
      const s = sp as SavedPrompt;
      setSubject(s.subject);
      setSelectedStyles(s.selectedStyles);
      setNegativePrompt(s.negativePrompt);
      setAspectRatio(s.aspectRatio);
    }
    setActiveTab('builder');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteSavedPrompt = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = savedPrompts.filter(p => p.id !== id);
    setSavedPrompts(updated);
    localStorage.setItem('saved_prompts', JSON.stringify(updated));
  };

  const deleteHistoryItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = history.filter(h => h.id !== id);
    setHistory(updated);
    localStorage.setItem('prompt_history', JSON.stringify(updated));
  };

  const clearHistory = () => {
    if (confirm("Deseja realmente limpar todo o histórico de gerações?")) {
      setHistory([]);
      localStorage.setItem('prompt_history', JSON.stringify([]));
    }
  };

  const toggleFavorite = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const updated = history.map(item => 
      item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
    );
    setHistory(updated);
    localStorage.setItem('prompt_history', JSON.stringify(updated));
  };

  const saveToHistory = (prompt: string, negative: string, ratio: string, urls?: string[], vUrl?: string) => {
    const newItem: HistoryItem = {
      id: Date.now().toString(),
      prompt,
      negative,
      timestamp: new Date().toISOString(),
      aspectRatio: ratio,
      selectedStyles: [...selectedStyles],
      imageUrls: urls,
      videoUrl: vUrl,
      isFavorite: false
    };
    const updated = [newItem, ...history].slice(0, 100);
    setHistory(updated);
    localStorage.setItem('prompt_history', JSON.stringify(updated));
    return newItem.id;
  };

  const handleAutoNegative = async (category: string = 'general') => {
    if (!subject && !selectedStyles.length) return alert("Defina o assunto ou estilos primeiro para contextualizar a IA.");
    setIsAutoGeneratingNegative(category);
    try {
      const autoNeg = await GeminiService.generateAutoNegative(finalPrompt, category);
      if (autoNeg) {
        setNegativePrompt(prev => {
          const combined = prev === NEGATIVE_DEFAULT ? autoNeg : `${prev}, ${autoNeg}`;
          const uniqueTags = Array.from(new Set(combined.split(',').map(t => t.trim()).filter(Boolean)));
          return uniqueTags.join(', ');
        });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsAutoGeneratingNegative(null);
    }
  };

  const generateImage = async () => {
    if (!finalPrompt) return;
    setIsGenerating(true);
    setGenerationStatus('Renderizando Imagem...');
    setGeneratedImages([]);
    setGeneratedVideo(null);
    try {
      const imgs = await GeminiService.generateImageRef(finalPrompt, negativePrompt, aspectRatio, imageCount);
      if (imgs.length > 0) {
        setGeneratedImages(imgs);
        saveToHistory(finalPrompt, negativePrompt, aspectRatio, imgs);
      }
    } catch (err) {
      alert("Erro na geração.");
    } finally {
      setIsGenerating(false);
      setGenerationStatus('');
    }
  };

  const generateVideo = async () => {
    if (!finalPrompt) return;
    setIsGenerating(true);
    setGeneratedImages([]);
    setGeneratedVideo(null);
    try {
      const vRatio = (aspectRatio === '9:16' || aspectRatio === '16:9') ? aspectRatio : '16:9';
      const video = await GeminiService.generateVideo(
        finalPrompt, 
        vRatio as '16:9' | '9:16', 
        undefined,
        'short',
        (status) => setGenerationStatus(status)
      );
      setGeneratedVideo(video);
      saveToHistory(finalPrompt, negativePrompt, vRatio, undefined, video);
    } catch (err) {
      alert("Erro ao gerar vídeo.");
    } finally {
      setIsGenerating(false);
      setGenerationStatus('');
    }
  };

  const downloadMedia = (url: string, filename: string) => {
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const shareMedia = async (url: string, title: string) => {
    if (navigator.share) {
      try {
        if (url.startsWith('data:')) {
          await navigator.share({
            title: title,
            text: `Confira esta obra gerada no NeonPrompt ULTRA: ${subject}`
          });
        } else {
          await navigator.share({
            title: title,
            url: url
          });
        }
      } catch (err) {
        console.error("Error sharing:", err);
      }
    } else {
      navigator.clipboard.writeText(`NeonPrompt: ${subject}\nEstilos: ${selectedStyles.join(', ')}`);
      alert("Compartilhamento não disponível. Prompt copiado.");
    }
  };

  const decodeVisual = async () => {
    if (!visionFile) return;
    setIsDecoding(true);
    setDecodedResult(null);
    try {
      const result = await GeminiService.describeVisual(visionFile.data, visionFile.type);
      if (result) {
        setDecodedResult(result);
      } else {
        throw new Error("Resposta da IA inválida");
      }
    } catch (err) {
      console.error("Decode Visual Error:", err);
      alert("Erro ao decodificar mídia.");
    } finally {
      setIsDecoding(false);
    }
  };

  const injectDecodedPrompt = () => {
    if (!decodedResult) return;
    setSubject(decodedResult.subject);
    setSelectedStyles(decodedResult.styles);
    setActiveTab('builder');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredSidebarItems = useMemo(() => {
    if (sidebarTab === 'history') return history;
    if (sidebarTab === 'favorites') return history.filter(h => h.isFavorite);
    return [];
  }, [sidebarTab, history]);

  const currentOutputHistoryId = useMemo(() => {
    if (generatedVideo) {
      return history.find(h => h.videoUrl === generatedVideo)?.id;
    }
    if (generatedImages.length > 0) {
      return history.find(h => h.imageUrls?.[0] === generatedImages[0])?.id;
    }
    return undefined;
  }, [generatedImages, generatedVideo, history]);

  const isCurrentOutputFavorite = useMemo(() => {
    if (!currentOutputHistoryId) return false;
    return history.find(h => h.id === currentOutputHistoryId)?.isFavorite || false;
  }, [currentOutputHistoryId, history]);

  return (
    <div className={`min-h-screen transition-all duration-300 font-sans ${isDarkMode ? 'bg-[#09090b] text-zinc-100' : 'bg-zinc-50 text-zinc-900'}`}>
      
      <header className={`sticky top-0 z-50 border-b backdrop-blur-md ${isDarkMode ? 'border-zinc-800/50 bg-[#09090b]/80' : 'border-zinc-200 bg-white/80'}`}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-600/20 text-lg">N</div>
            <h1 className="text-lg font-black tracking-tight uppercase">NeonPrompt <span className="text-indigo-500 font-light">ULTRA</span></h1>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-2.5 rounded-xl border border-zinc-800 hover:bg-zinc-800/50 transition-colors">
              {isDarkMode ? '☀️' : '🌙'}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        <div className="lg:col-span-8 space-y-12">
          
          <div className="flex justify-between items-center">
             <nav className="flex p-1 bg-zinc-900/50 rounded-2xl w-fit border border-zinc-800/50 shadow-inner">
                <button onClick={() => setActiveTab('builder')} className={`px-8 py-3 rounded-xl text-[9px] font-black tracking-widest transition-all uppercase ${activeTab === 'builder' ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20' : 'text-zinc-500 hover:text-zinc-300'}`}>Builder</button>
                <button onClick={() => setActiveTab('editor')} className={`px-8 py-3 rounded-xl text-[9px] font-black tracking-widest transition-all uppercase ${activeTab === 'editor' ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-600/20' : 'text-zinc-500 hover:text-zinc-300'}`}>Editor Pro</button>
                <button onClick={() => setActiveTab('vision')} className={`px-8 py-3 rounded-xl text-[9px] font-black tracking-widest transition-all uppercase ${activeTab === 'vision' ? 'bg-purple-600 text-white shadow-xl shadow-purple-600/20' : 'text-zinc-500 hover:text-zinc-300'}`}>Vision Decoder</button>
             </nav>
          </div>

          {activeTab === 'builder' ? (
            <div className="space-y-12 animate-in fade-in duration-700">
              
              <section className="space-y-6">
                <div className="flex items-center gap-4">
                   <div className="h-px flex-1 bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent"></div>
                   <button 
                     onClick={() => setShowPresetsModal(true)}
                     className="px-10 py-4 bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-black uppercase tracking-[0.4em] rounded-[2rem] shadow-2xl shadow-indigo-600/30 transition-all transform hover:scale-105 active:scale-95 flex items-center gap-3"
                   >
                     ⚡ Abrir Biblioteca de Presets
                   </button>
                   <div className="h-px flex-1 bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent"></div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-5">
                  {READY_MODES.slice(0, 5).map(mode => (
                    <button
                      key={mode.id}
                      onClick={() => applyReadyMode(mode)}
                      className={`group flex flex-col items-center justify-center p-6 rounded-[2.5rem] border transition-all text-center gap-4 hover:scale-[1.03] active:scale-[0.97] ${
                        isDarkMode ? 'bg-zinc-900/10 border-zinc-800/40 hover:border-indigo-500/40 hover:bg-indigo-500/[0.01]' : 'bg-white border-zinc-200 hover:border-indigo-500 shadow-sm'
                      }`}
                    >
                      <span className="text-4xl group-hover:animate-bounce-short transition-transform">{mode.icon}</span>
                      <div className="space-y-1">
                        <span className="text-[11px] font-black uppercase block tracking-tight">{mode.label}</span>
                        <span className="text-[8px] opacity-20 block leading-tight px-2 font-bold">{mode.description}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
              
              <section className={`p-10 rounded-[3rem] border transition-all duration-700 shadow-2xl ${isDarkMode ? 'bg-[#0a0a0c] border-zinc-800/50 focus-within:border-indigo-500/30' : 'bg-white border-zinc-200 shadow-sm'}`}>
                <div className="flex justify-between items-center mb-8">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-500/60">Assunto Central & Visão</label>
                  <div className="flex gap-4">
                    <button onClick={saveCurrentPrompt} className={`text-[9px] font-black tracking-widest transition-all px-4 py-2 rounded-xl border ${savePromptSuccess ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'text-zinc-500 border-zinc-800/50 hover:text-indigo-400 hover:bg-indigo-500/5 hover:border-indigo-400/20'}`}>
                      {savePromptSuccess ? 'CONSERVADO ✓' : 'SALVAR TEMPLATE'}
                    </button>
                  </div>
                </div>
                <textarea
                  className="w-full bg-transparent border-none outline-none text-3xl font-light placeholder-zinc-800 resize-none h-40 custom-scrollbar leading-relaxed"
                  placeholder="Descreva a alma da sua imagem..."
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
                
                {promptScore && (
                  <div className="mt-10 pt-10 border-t border-zinc-800/30 space-y-6 animate-in slide-in-from-bottom-3 duration-700">
                    <div className="flex items-center gap-5">
                      <div className="flex-1 h-1 bg-zinc-800/30 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-indigo-700 via-indigo-400 to-emerald-400 transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(99,102,241,0.3)]" style={{width: `${promptScore.score}%`}}></div>
                      </div>
                      <span className="text-[11px] font-black text-indigo-400 tracking-tighter whitespace-nowrap">{promptScore.score}% QUALIDADE IA</span>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {promptScore.suggestions.map((s, i) => (
                        <span key={i} className="text-[9px] font-bold bg-indigo-500/5 text-indigo-400/70 px-5 py-2 rounded-2xl border border-indigo-500/10 uppercase tracking-tighter">⚡ {s}</span>
                      ))}
                    </div>
                  </div>
                )}
              </section>

              <section className={`p-10 rounded-[3rem] border border-dashed transition-all ${isDarkMode ? 'bg-rose-500/[0.005] border-rose-500/10 shadow-inner' : 'bg-rose-50/10 border-rose-100'}`}>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8 mb-10">
                  <div className="flex items-center gap-4">
                     <label className="text-[10px] font-black uppercase tracking-[0.4em] text-rose-500/40">Exclusão Negativa Pro</label>
                     <button 
                       onClick={() => handleAutoNegative('smart')}
                       disabled={!!isAutoGeneratingNegative}
                       title="Sugerir Negativos com IA"
                       className={`w-8 h-8 flex items-center justify-center rounded-full transition-all border ${
                         isAutoGeneratingNegative === 'smart' 
                         ? 'bg-rose-600 border-rose-500 text-white animate-spin' 
                         : 'bg-rose-500/5 text-rose-500/60 border-rose-500/10 hover:bg-rose-600 hover:text-white shadow-lg shadow-rose-600/20'
                       }`}
                     >
                       ✨
                     </button>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {[
                      { id: 'technical', label: 'Técnico', icon: '⚙️' },
                      { id: 'anatomy', label: 'Anatomia', icon: '👤' },
                      { id: 'style', label: 'Estética', icon: '✨' },
                      { id: 'cleanliness', label: 'Limpeza', icon: '🧼' }
                    ].map(cat => (
                      <button 
                        key={cat.id}
                        onClick={() => handleAutoNegative(cat.id)}
                        disabled={!!isAutoGeneratingNegative}
                        className={`flex items-center gap-2.5 px-5 py-2.5 rounded-2xl text-[9px] font-black uppercase tracking-widest transition-all ${
                          isAutoGeneratingNegative === cat.id 
                          ? 'bg-rose-600 text-white animate-pulse' 
                          : 'bg-rose-500/5 text-rose-500/60 hover:bg-rose-500 hover:text-white border border-rose-500/10 shadow-sm'
                        }`}
                      >
                        <span>{cat.icon}</span>
                        {isAutoGeneratingNegative === cat.id ? 'ANALISANDO...' : cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className={`p-6 rounded-[2rem] mb-10 border transition-all ${isDarkMode ? 'bg-black/30 border-zinc-800/40 focus-within:border-rose-500/20' : 'bg-white border-zinc-200 shadow-sm'}`}>
                  <input 
                    className="w-full bg-transparent border-none outline-none text-sm text-zinc-500 font-medium placeholder-zinc-800"
                    placeholder="Liste o que deve ser evitado a todo custo..."
                    value={negativePrompt}
                    onChange={(e) => setNegativePrompt(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                   {NEGATIVE_CATEGORIES.map(category => (
                     <div key={category.name} className="space-y-4">
                        <label className="text-[8px] font-black uppercase tracking-[0.3em] opacity-10 px-1">{category.name}</label>
                        <div className="flex flex-wrap gap-2.5">
                           {category.tags.map(tag => {
                             const isActive = negativePrompt.toLowerCase().includes(tag.toLowerCase());
                             return (
                               <button 
                                 key={tag}
                                 onClick={() => toggleNegativeTag(tag)}
                                 className={`text-[9px] font-bold uppercase tracking-tighter px-4 py-2.5 rounded-2xl border transition-all ${
                                   isActive 
                                   ? 'bg-rose-600 border-rose-600 text-white shadow-xl shadow-rose-600/20 scale-105 z-10' 
                                   : isDarkMode ? 'bg-zinc-900/40 border-zinc-800 text-zinc-600 hover:border-zinc-700 hover:text-zinc-400' : 'bg-white border-zinc-200 text-zinc-400 hover:border-zinc-300'
                                 }`}
                               >
                                 {tag}
                               </button>
                             );
                           })}
                        </div>
                     </div>
                   ))}
                </div>
              </section>

              <section className="space-y-8">
                <div className="flex items-center gap-6 overflow-x-auto pb-5 custom-scrollbar">
                  {CATEGORIES.map((cat, idx) => (
                    <button 
                      key={idx}
                      onClick={() => setActiveStyleCategory(idx)}
                      className={`whitespace-nowrap px-8 py-4 rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.2em] transition-all border ${activeStyleCategory === idx ? 'bg-indigo-600 border-indigo-500 text-white shadow-2xl shadow-indigo-600/30 scale-105' : 'bg-zinc-900/20 border-zinc-800/40 text-zinc-600 hover:text-zinc-200 hover:border-zinc-700'}`}
                    >
                      {cat.name.split('. ')[1]}
                    </button>
                  ))}
                </div>

                <div className={`p-12 rounded-[4rem] border transition-all duration-700 ${isDarkMode ? 'bg-[#0a0a0c] border-zinc-800/30 shadow-2xl' : 'bg-white border-zinc-200 shadow-sm'}`}>
                  <div className="mb-10 max-w-md mx-auto relative group">
                    <input 
                      type="text" 
                      placeholder="Pesquisar estilo nesta categoria..."
                      value={styleSearchQuery}
                      onChange={(e) => setStyleSearchQuery(e.target.value)}
                      className={`w-full py-4 px-12 rounded-3xl border text-xs outline-none transition-all ${isDarkMode ? 'bg-zinc-950/50 border-zinc-800 text-zinc-400 focus:border-indigo-500/30 focus:bg-black/50' : 'bg-zinc-50 border-zinc-200'}`}
                    />
                    <span className="absolute left-5 top-1/2 -translate-y-1/2 text-lg opacity-20">🔍</span>
                  </div>

                  <div className="flex flex-wrap gap-4 justify-center">
                    {filteredStyleItems.map(style => (
                      <button 
                        key={style}
                        onClick={() => toggleStyle(style)}
                        className={`px-6 py-3.5 rounded-[1.5rem] text-[11px] font-bold border transition-all duration-300 active:scale-90 ${
                          selectedStyles.includes(style) 
                          ? 'bg-indigo-600 border-indigo-600 text-white scale-110 shadow-[0_10px_30px_rgba(79,70,229,0.4)] z-20' 
                          : isDarkMode ? 'border-zinc-800/40 text-zinc-600 hover:bg-zinc-800/20 hover:text-zinc-200 hover:border-zinc-600 hover:scale-105' : 'border-zinc-200 text-zinc-500 hover:bg-zinc-50 hover:scale-105'
                        }`}
                      >
                        {style}
                      </button>
                    ))}
                  </div>
                </div>
              </section>
            </div>
          ) : activeTab === 'editor' ? (
            <div className="animate-in fade-in slide-in-from-left-6 duration-700">
               <section className={`p-12 rounded-[4rem] border ${isDarkMode ? 'bg-[#0a0a0c] border-zinc-800/50 shadow-2xl' : 'bg-white border-zinc-200 shadow-xl'}`}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                  <div className="space-y-8 text-center flex flex-col items-center">
                    <label className="text-[10px] font-black uppercase tracking-[0.4em] opacity-20">Material Base de Edição</label>
                    <div 
                      onClick={() => editorUploadRef.current?.click()}
                      className={`relative aspect-square w-full rounded-[3.5rem] border-2 border-dashed flex items-center justify-center cursor-pointer overflow-hidden transition-all group ${isDarkMode ? 'bg-zinc-950/50 border-zinc-800/50 hover:border-emerald-500/50 hover:bg-emerald-500/[0.01]' : 'bg-gray-50 border-zinc-200 hover:border-emerald-500'}`}
                    >
                      {editorSourceImage ? (
                        <img src={editorSourceImage} alt="Editor Source" className="w-full h-full object-contain p-10 drop-shadow-2xl" />
                      ) : (
                        <div className="p-12 space-y-6">
                          <span className="text-6xl block opacity-10 group-hover:opacity-100 group-hover:scale-110 group-hover:drop-shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all duration-700">📤</span>
                          <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-10 group-hover:opacity-40">Arraste ou Clique para Importar</p>
                        </div>
                      )}
                      <input ref={editorUploadRef} type="file" className="hidden" accept="image/*" onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = () => setEditorSourceImage(reader.result as string);
                          reader.readAsDataURL(file);
                        }
                      }} />
                    </div>
                    
                    <button 
                      onClick={() => editorUploadRef.current?.click()}
                      className="w-fit px-10 py-4 rounded-2xl bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-[10px] font-black uppercase tracking-[0.2em] transition-all shadow-lg active:scale-95 flex items-center gap-3"
                    >
                      <span>📂</span> Carregar Nova Imagem
                    </button>
                  </div>
                  <div className="flex flex-col justify-between py-10">
                    <div className="space-y-8">
                      <label className="text-[10px] font-black uppercase tracking-[0.4em] opacity-20">Instruções de Modificação</label>
                      <textarea 
                        className={`w-full p-10 rounded-[3rem] border outline-none transition-all h-80 text-xl font-light resize-none leading-relaxed ${isDarkMode ? 'bg-zinc-950/50 border-zinc-800/50 focus:border-emerald-500/50 shadow-inner' : 'bg-gray-50 border-zinc-200 focus:border-emerald-500 shadow-sm'}`}
                        placeholder="Descreva exatamente o que a IA deve mudar..."
                        value={editorInstructions}
                        onChange={(e) => setEditorInstructions(e.target.value)}
                      />
                    </div>
                    <button 
                      onClick={async () => {
                        if (!editorSourceImage || !editorInstructions) return;
                        setIsEditing(true);
                        try {
                          const result = await GeminiService.editImage(editorSourceImage, editorInstructions);
                          if (result) {
                            setGeneratedImages([result]);
                            saveToHistory(`IA Edit Pro: ${editorInstructions.slice(0, 30)}...`, negativePrompt, aspectRatio, [result]);
                            setActiveTab('builder');
                          }
                        } catch (err) { alert("Erro ao processar edição de imagem."); } finally { setIsEditing(false); }
                      }}
                      disabled={isEditing || !editorSourceImage || !editorInstructions}
                      className="w-full py-7 rounded-[2.5rem] bg-emerald-600 hover:bg-emerald-700 disabled:opacity-20 text-white font-black text-xs shadow-2xl shadow-emerald-600/30 transition-all uppercase tracking-[0.5em] transform active:scale-95"
                    >
                      {isEditing ? '🌀 Sincronizando Pixel por Pixel...' : 'Aplicar Transformação IA'}
                    </button>
                  </div>
                </div>
              </section>
            </div>
          ) : (
            <div className="animate-in fade-in slide-in-from-right-6 duration-700 space-y-12">
               <section className={`p-12 rounded-[4rem] border ${isDarkMode ? 'bg-[#0a0a0c] border-zinc-800/50 shadow-2xl' : 'bg-white border-zinc-200 shadow-xl'}`}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    <div className="space-y-8 text-center">
                       <label className="text-[10px] font-black uppercase tracking-[0.4em] opacity-20">Input Visual (Imagem ou Vídeo)</label>
                       <div 
                         onClick={() => visionUploadRef.current?.click()}
                         className={`relative aspect-video rounded-[3rem] border-2 border-dashed flex items-center justify-center cursor-pointer overflow-hidden transition-all group ${isDarkMode ? 'bg-zinc-950/50 border-zinc-800/50 hover:border-purple-500/50' : 'bg-gray-50 border-zinc-200 hover:border-purple-500'}`}
                       >
                         {visionFile ? (
                           visionFile.type.startsWith('video') ? (
                             <video src={visionFile.data} className="w-full h-full object-cover" />
                           ) : (
                             <img src={visionFile.data} alt="Vision Input" className="w-full h-full object-contain" />
                           )
                         ) : (
                           <div className="p-12 space-y-4">
                             <span className="text-5xl block group-hover:animate-pulse">👁️‍🗨️</span>
                             <p className="text-[10px] font-black uppercase tracking-widest opacity-20">Arraste Mídia para Decodificar</p>
                           </div>
                         )}
                         <input ref={visionUploadRef} type="file" className="hidden" accept="image/*,video/*" onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onload = () => {
                                setVisionFile({data: reader.result as string, type: file.type});
                                setDecodedResult(null);
                              };
                              reader.readAsDataURL(file);
                            }
                         }} />
                         
                         {isDecoding && (
                           <div className="absolute inset-0 bg-purple-600/10 backdrop-blur-sm flex flex-col items-center justify-center gap-4">
                              <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                              <span className="text-[10px] font-black uppercase tracking-[0.5em] text-purple-400">Escaneando Vetores...</span>
                           </div>
                         )}
                       </div>
                       
                       <button 
                         onClick={decodeVisual}
                         disabled={isDecoding || !visionFile}
                         className="w-full py-5 rounded-[2rem] bg-purple-600 hover:bg-purple-700 disabled:opacity-20 text-white font-black text-[10px] shadow-2xl shadow-purple-600/30 transition-all uppercase tracking-[0.4em]"
                       >
                         {isDecoding ? '🌀 Processando...' : 'Decodificar Prompt da Mídia'}
                       </button>
                    </div>

                    <div className="space-y-10">
                       <label className="text-[10px] font-black uppercase tracking-[0.4em] opacity-20">Resultados da Decodificação</label>
                       
                       {decodedResult ? (
                         <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div className="p-8 rounded-[2.5rem] border border-zinc-800/50 bg-black/40 space-y-4">
                               <p className="text-[9px] font-black uppercase tracking-widest text-purple-400 opacity-50">Assunto</p>
                               <p className="text-lg font-light leading-relaxed">{decodedResult.subject}</p>
                            </div>

                            <div className="space-y-4">
                               <p className="text-[9px] font-black uppercase tracking-widest text-purple-400 opacity-50 px-4">Estilos Detectados</p>
                               <div className="flex flex-wrap gap-2.5">
                                  {decodedResult.styles.map(s => (
                                    <span key={s} className="px-4 py-2 rounded-xl bg-purple-600/10 border border-purple-500/20 text-purple-400 text-[9px] font-black uppercase tracking-tighter">{s}</span>
                                  ))}
                               </div>
                            </div>

                            <button 
                              onClick={injectDecodedPrompt}
                              className="w-full py-6 rounded-[2rem] border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white font-black text-[10px] transition-all uppercase tracking-[0.4em] shadow-xl hover:shadow-purple-600/20"
                            >
                              🚀 Injetar no Builder Studio
                            </button>
                         </div>
                       ) : (
                         <div className="h-full flex flex-col items-center justify-center opacity-10 space-y-4 text-center border-2 border-dashed border-zinc-800/50 rounded-[3rem] p-10">
                            <span className="text-6xl">🤖</span>
                            <p className="text-[10px] font-black uppercase tracking-[0.3em]">Aguardando Dados do Scanner...</p>
                         </div>
                       )}
                    </div>
                  </div>
               </section>
            </div>
          )}
        </div>

        <div className="lg:col-span-4 space-y-10">
          <div className="sticky top-24 space-y-10">
            
            <section className={`p-10 rounded-[3.5rem] border shadow-2xl transition-all duration-700 ${isDarkMode ? 'bg-[#050505] border-zinc-800/80' : 'bg-white border-zinc-200 shadow-zinc-200/50'}`}>
              <div className="space-y-10">
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <label className="text-[10px] font-black text-indigo-500/60 uppercase tracking-[0.4em]">Orquestração Master</label>
                    <button onClick={copyPrompt} className={`text-[9px] font-black tracking-widest px-4 py-2 rounded-xl border transition-all ${copySuccess ? 'bg-indigo-600 text-white border-indigo-500' : 'border-zinc-800 text-zinc-600 hover:text-indigo-400 hover:border-indigo-400/30'}`}>
                      {copySuccess ? 'COPIADO ✓' : 'COPIAR STRING'}
                    </button>
                  </div>
                  <div className={`p-8 rounded-[2.5rem] border font-mono text-[11px] leading-relaxed break-words h-48 overflow-y-auto custom-scrollbar transition-all ${isDarkMode ? 'bg-black/60 border-zinc-800/50 text-zinc-500 focus-within:text-zinc-200' : 'bg-zinc-50 border-zinc-200 text-zinc-600'}`}>
                    {finalPrompt || <span className="opacity-10 italic uppercase tracking-[0.2em] font-sans">Aguardando definição dos vetores de estilo...</span>}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <label className="text-[9px] font-black opacity-10 uppercase tracking-[0.3em]">Aspect Ratio</label>
                    <select value={aspectRatio} onChange={(e) => setAspectRatio(e.target.value as any)} className={`w-full border rounded-2xl p-4 text-[11px] font-bold outline-none transition-all cursor-pointer ${isDarkMode ? 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-indigo-500/30' : 'bg-white border-zinc-200'}`}>
                      {ASPECT_RATIOS.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
                    </select>
                  </div>
                  <div className="space-y-4">
                    <label className="text-[9px] font-black opacity-10 uppercase tracking-[0.3em]">Variações</label>
                    <div className="flex bg-zinc-950/40 border border-zinc-800/50 rounded-2xl p-1 gap-1">
                      {[1, 2, 4].map(n => (
                        <button key={n} onClick={() => setImageCount(n)} className={`flex-1 py-3 rounded-xl text-[10px] font-black transition-all ${imageCount === n ? 'bg-zinc-800 text-white shadow-xl' : 'text-zinc-700 hover:text-zinc-400'}`}>{n}</button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-5 pt-4">
                  <button 
                    onClick={generateImage}
                    disabled={isGenerating || !subject}
                    className="w-full py-7 rounded-[2.5rem] bg-indigo-600 hover:bg-indigo-700 disabled:opacity-20 text-white font-black text-xs shadow-2xl shadow-indigo-600/50 transition-all uppercase tracking-[0.5em] transform active:scale-95 group relative overflow-hidden"
                  >
                    <span className="relative z-10">{isGenerating && !generatedVideo && generatedImages.length === 0 ? '🌀 Renderizando...' : '🎨 Criar Obra Digital'}</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  </button>
                  <button 
                    onClick={generateVideo}
                    disabled={isGenerating || !subject}
                    className="w-full py-6 rounded-[2rem] border border-indigo-500/20 hover:bg-indigo-500/5 text-indigo-500/70 disabled:opacity-20 font-black text-[10px] transition-all uppercase tracking-[0.4em] transform active:scale-95"
                  >
                     🎬 Gerar Vídeo Cinema (Veo)
                  </button>
                </div>
                
                {generationStatus && (
                   <div className="text-center animate-pulse">
                      <p className="text-[10px] font-black text-indigo-400/40 uppercase tracking-[0.3em]">{generationStatus}</p>
                   </div>
                )}
              </div>
            </section>

            <section className={`p-10 rounded-[4rem] border transition-all h-[650px] flex flex-col shadow-2xl ${isDarkMode ? 'bg-[#0a0a0c] border-zinc-800/40 shadow-inner' : 'bg-white border-zinc-200 shadow-sm'}`}>
               <nav className="flex gap-2 bg-zinc-950/40 p-2 rounded-[2rem] mb-10 border border-zinc-800/30">
                 <button onClick={() => setSidebarTab('history')} className={`flex-1 py-3.5 rounded-[1.5rem] text-[9px] font-black uppercase tracking-[0.2em] transition-all ${sidebarTab === 'history' ? 'bg-zinc-800 text-white shadow-2xl' : 'text-zinc-700 hover:text-zinc-400'}`}>Log</button>
                 <button onClick={() => setSidebarTab('favorites')} className={`flex-1 py-3.5 rounded-[1.5rem] text-[9px] font-black uppercase tracking-[0.2em] transition-all ${sidebarTab === 'favorites' ? 'bg-zinc-800 text-white shadow-2xl' : 'text-zinc-700 hover:text-zinc-400'}`}>Favs</button>
                 <button onClick={() => setSidebarTab('prompts')} className={`flex-1 py-3.5 rounded-[1.5rem] text-[9px] font-black uppercase tracking-[0.2em] transition-all ${sidebarTab === 'prompts' ? 'bg-zinc-800 text-white shadow-2xl' : 'text-zinc-700 hover:text-zinc-400'}`}>Templates</button>
               </nav>

               <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-6">
                  {sidebarTab === 'prompts' ? (
                    savedPrompts.map(p => (
                      <div key={p.id} onClick={() => loadSavedPrompt(p)} className="group relative p-6 rounded-[2.5rem] border border-zinc-800/40 hover:border-indigo-500/40 bg-zinc-950/30 hover:bg-indigo-500/[0.01] transition-all cursor-pointer">
                        <div className="flex justify-between items-start mb-4">
                           <span className="text-[10px] font-black uppercase text-indigo-400/80 tracking-tighter truncate max-w-[80%]">{p.name}</span>
                           <button onClick={(e) => deleteSavedPrompt(p.id, e)} className="text-[10px] opacity-0 group-hover:opacity-100 hover:text-rose-500 transition-all font-black">✕</button>
                        </div>
                        <p className="text-[9px] text-zinc-600 line-clamp-2 italic font-medium">"{p.subject}"</p>
                      </div>
                    ))
                  ) : (
                    filteredSidebarItems.map(item => (
                      <div key={item.id} onClick={() => loadSavedPrompt(item)} className="flex gap-5 p-5 rounded-[2.5rem] hover:bg-zinc-800/40 transition-all cursor-pointer border border-transparent hover:border-zinc-800/50 group relative">
                        <div className="shrink-0 relative group/thumb">
                          <div className={`w-16 h-16 rounded-[1.5rem] bg-zinc-900 overflow-hidden border border-zinc-800 transition-all shadow-xl`}>
                            {item.videoUrl ? <div className="w-full h-full flex items-center justify-center bg-indigo-900/20">🎬</div> : item.imageUrls && <img src={item.imageUrls[0]} className="w-full h-full object-cover" />}
                          </div>
                          <button onClick={(e) => toggleFavorite(item.id, e)} className={`absolute -top-1 -left-1 w-6 h-6 rounded-full flex items-center justify-center text-[10px] transition-all z-10 ${item.isFavorite ? 'bg-yellow-500 text-black shadow-lg scale-110' : 'bg-zinc-900/80 text-zinc-600 opacity-0 group-hover/thumb:opacity-100'}`}>★</button>
                        </div>
                        <div className="flex-1 min-w-0 flex flex-col justify-center">
                          <p className="text-[9px] font-bold text-zinc-500 truncate tracking-tight group-hover:text-zinc-200">{item.prompt}</p>
                          <button onClick={(e) => deleteHistoryItem(item.id, e)} className="ml-3 text-[10px] absolute right-4 text-zinc-800 hover:text-rose-500 opacity-0 group-hover:opacity-100 font-black">✕</button>
                        </div>
                      </div>
                    ))
                  )}
               </div>
            </section>
          </div>
        </div>
      </main>

      {/* Output Floating Panel */}
      {(generatedImages.length > 0 || generatedVideo) && (
        <div className="fixed bottom-12 left-12 z-[100] animate-in slide-in-from-left-12 duration-1000">
           <div className={`p-6 rounded-[3rem] border border-zinc-800/80 bg-[#0a0a0c]/95 backdrop-blur-3xl shadow-[0_30px_100px_rgba(0,0,0,1)] flex flex-col gap-6 max-w-sm border-indigo-500/10`}>
              <div className="flex justify-between items-center px-4">
                 <span className="text-[9px] font-black uppercase tracking-[0.4em] text-indigo-400/80">Output Estúdio</span>
                 <button onClick={() => { setGeneratedImages([]); setGeneratedVideo(null); }} className="w-8 h-8 flex items-center justify-center rounded-full bg-zinc-800/50 text-zinc-500 hover:text-white hover:bg-zinc-700 transition-all">✕</button>
              </div>
              
              <div 
                className="rounded-[2.5rem] overflow-hidden border border-zinc-800 shadow-2xl group relative bg-black cursor-pointer"
                onClick={() => setFullscreenMedia(generatedVideo || generatedImages[0])}
              >
                 {generatedVideo ? (
                    <video src={generatedVideo} autoPlay loop muted className="w-full" />
                 ) : (
                    <div className={`grid ${generatedImages.length > 1 ? 'grid-cols-2 gap-0.5' : 'grid-cols-1'}`}>
                      {generatedImages.map((img, idx) => (
                        <img key={idx} src={img} className="w-full aspect-square object-cover" />
                      ))}
                    </div>
                 )}
                 <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white font-black text-[9px] uppercase tracking-widest bg-black/60 px-6 py-3 rounded-2xl backdrop-blur-md">⛶ Fullscreen</span>
                 </div>
              </div>

              <div className="flex gap-3 px-2">
                <button 
                  onClick={() => {
                    const mediaUrl = generatedVideo || generatedImages[0];
                    const ext = generatedVideo ? 'mp4' : 'png';
                    downloadMedia(mediaUrl, `neonprompt-${Date.now()}.${ext}`);
                  }}
                  className="flex-1 py-4 bg-zinc-800 hover:bg-zinc-700 text-white text-[9px] font-black uppercase tracking-widest rounded-2xl shadow-xl transition-all"
                >
                  📥 Baixar
                </button>
                <button 
                  onClick={() => currentOutputHistoryId && toggleFavorite(currentOutputHistoryId)}
                  className={`px-5 rounded-2xl border transition-all ${isCurrentOutputFavorite ? 'bg-yellow-500 text-black border-yellow-600' : 'bg-transparent border-zinc-800 text-zinc-500 hover:text-yellow-500'}`}
                >
                  {isCurrentOutputFavorite ? '★ Fav' : '☆ Fav'}
                </button>
                <button 
                  onClick={() => shareMedia(generatedVideo || generatedImages[0], "NeonPrompt Art")}
                  className="px-5 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl shadow-xl transition-all text-[9px] font-black"
                >
                  🔗 Share
                </button>
              </div>
           </div>
        </div>
      )}

      {/* Fullscreen Viewer Modal */}
      {fullscreenMedia && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 sm:p-12 animate-in fade-in duration-300">
           <div className="absolute inset-0 bg-black/95 backdrop-blur-2xl" onClick={() => setFullscreenMedia(null)}></div>
           
           <div className="relative w-full max-w-6xl max-h-[90vh] flex flex-col items-center justify-center gap-8 animate-in zoom-in-95 duration-500">
              <button 
                onClick={() => setFullscreenMedia(null)}
                className="absolute -top-12 right-0 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-all text-xl"
              >
                ✕
              </button>

              <div className="relative w-full h-full flex items-center justify-center rounded-[3rem] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-white/5 bg-black">
                 {fullscreenMedia.includes('mp4') || generatedVideo ? (
                    <video src={fullscreenMedia} controls autoPlay loop className="max-w-full max-h-[80vh] object-contain" />
                 ) : (
                    <img src={fullscreenMedia} alt="Fullscreen View" className="max-w-full max-h-[80vh] object-contain" />
                 )}
              </div>

              <div className="flex gap-6 animate-in slide-in-from-bottom-4 duration-700 delay-300">
                 <button 
                   onClick={() => downloadMedia(fullscreenMedia, `neonprompt-full-${Date.now()}`)}
                   className="px-12 py-5 bg-white text-black font-black text-[10px] uppercase tracking-[0.3em] rounded-[2rem] shadow-2xl hover:scale-105 active:scale-95 transition-all"
                 >
                   Fazer Download High-Res
                 </button>
                 <button 
                   onClick={() => shareMedia(fullscreenMedia, "NeonPrompt Art")}
                   className="px-12 py-5 bg-indigo-600 text-white font-black text-[10px] uppercase tracking-[0.3em] rounded-[2rem] shadow-2xl hover:scale-105 active:scale-95 transition-all"
                 >
                   Compartilhar Arte
                 </button>
              </div>
           </div>
        </div>
      )}

      {/* Presets Modal */}
      {showPresetsModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 sm:p-12">
           <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" onClick={() => setShowPresetsModal(false)}></div>
           <div className="relative w-full max-w-4xl max-h-[85vh] overflow-y-auto custom-scrollbar bg-zinc-950 border border-zinc-800 p-12 rounded-[4rem] animate-in zoom-in-95 duration-500">
              <div className="flex justify-between items-center mb-12">
                 <h2 className="text-2xl font-black uppercase tracking-widest">Biblioteca de Presets</h2>
                 <button onClick={() => setShowPresetsModal(false)} className="w-12 h-12 flex items-center justify-center rounded-full bg-zinc-900 text-zinc-500 hover:text-white transition-all text-xl">✕</button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                 {READY_MODES.map(mode => (
                   <button 
                     key={mode.id}
                     onClick={() => applyReadyMode(mode)}
                     className="group p-8 rounded-[3rem] border border-zinc-900 hover:border-indigo-500/40 bg-zinc-900/20 hover:bg-indigo-500/[0.02] transition-all text-left space-y-4"
                   >
                     <span className="text-5xl block group-hover:scale-110 transition-transform">{mode.icon}</span>
                     <div>
                        <h3 className="text-xs font-black uppercase tracking-widest text-indigo-400 group-hover:text-white transition-colors">{mode.label}</h3>
                        <p className="text-[10px] opacity-30 leading-relaxed font-medium mt-2">{mode.description}</p>
                     </div>
                   </button>
                 ))}
                 
                 {/* Preset Extra: Tipografia e Fontes de Categorias */}
                 <div className="p-8 rounded-[3rem] border border-zinc-900 bg-zinc-900/10 space-y-6">
                    <span className="text-5xl block">🔡</span>
                    <h3 className="text-xs font-black uppercase tracking-widest text-emerald-400">Tipografia & Fontes</h3>
                    <div className="flex flex-wrap gap-2">
                       {CATEGORIES.find(c => c.name.includes("TIPOGRAFIA"))?.items.slice(0, 8).map(item => (
                         <span key={item} onClick={() => toggleStyle(item)} className="px-3 py-1 bg-zinc-900 text-[8px] font-black uppercase tracking-tighter cursor-pointer hover:bg-emerald-500 hover:text-white rounded-lg transition-all">{item}</span>
                       ))}
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default App;
