import { StyleCategory, AspectRatio } from './types';

export const READY_MODES = [
  {
    id: 'typographic',
    label: 'Tipografia',
    icon: '🔡',
    description: 'Layouts dinâmicos e design gráfico minimalista.',
    styles: ['Typography Design', 'Mixed Fonts', 'Graphic Design Shapes', 'Swiss Style', 'Modern Sans Serif', 'Constructivism Aesthetic']
  },
  {
    id: 'quote_art',
    label: 'Quote Art',
    icon: '💬',
    description: 'Citações editoriais limpas e sofisticadas.',
    styles: ['Elegant Typography', 'Editorial Design', 'Minimalist Layout', 'Inspirational Quote Style', 'Clean Aesthetics', 'Negative Space Design']
  },
  {
    id: 'lettering',
    label: 'Lettering',
    icon: '✒️',
    description: 'Estilos de letras manuais e caligrafia artística.',
    styles: ['Hand-drawn Lettering', 'Custom Calligraphy', 'Brush Script', 'Ink Splatters', 'Organic Shapes', 'Victorian Decorative Style']
  },
  {
    id: 'estampa',
    label: 'Estampa',
    icon: '👕',
    description: 'Design para camisetas: frases, fontes mistas e formas.',
    styles: ['T-shirt Design', 'Graphic Print', 'Mixed Font Typography', 'Vector Illustration', 'Bold Lettering', 'Circular Text', 'Geometric Shapes Integration', 'Apparel Design Aesthetic', 'Silk Screen Style']
  },
  {
    id: 'realismo',
    label: 'Realismo',
    icon: '📸',
    description: 'Fotografia ultra-realista de alta definição.',
    styles: ['Photorealistic', 'Hyper-realistic', '8K Resolution', 'Sharp Focus', 'Cinematic Lighting', 'Raw Photo Style', 'Highly Detailed Texture', 'Masterpiece Quality']
  },
  {
    id: 'conceito',
    label: 'Conceito',
    icon: '💡',
    description: 'Arte conceitual, world building e visões épicas.',
    styles: ['Concept Art', 'Architectural Visualization', 'World Building', 'Blueprint Style', 'Environment Design', 'Matte Painting', 'Epic Scale', 'Sci-fi Vision']
  },
  {
    id: 'psicologico',
    label: 'Psicológico',
    icon: '🧠',
    description: 'Estética surrealista e profundidade emocional.',
    styles: ['Surrealism', 'Psychological Portrait', 'Abstract Expressionism', 'Dreamy Atmosphere', 'Symbolism', 'Ethereal Lighting', 'Emotional Depth', 'Metaphorical Visuals']
  }
];

export const CATEGORIES: StyleCategory[] = [
  {
    name: '0. LINHAS, GRAFITE E TEXTURAS',
    items: [
      'Ballpoint Pen Drawing', 'Basketweave Hatching', 'Biro Art', 'Bristol Board Texture', 'Brush Pen', 'Copic Marker', 'Contour Hatching', 'Crayon Texture', 'Cross-hatching', 'Dry Brush Acrylic', 'Fan Brush', 'Filbert Brush', 'Fine Liner Drawing', 'Fine Tip Marker', 'Flat Brush', 'Granulating Watercolor', 'Hard Graphite Pencil', 'Hachura cruzada', 'Hot Pressed Paper', 'Kraft Paper Grain', 'Lápis fino', 'Lápis grafite duro', 'Lápis grafite macio', 'Line Art', 'Oil Pastel Texture', 'Oil Painting Texture', 'One-Line Drawing', 'Oval Brush', 'Pentel Brush Pen', 'Pointillism', 'Pontos coloridos', 'Pontos finos', 'Round Brush', 'Sable Brush', 'Scribble Art', 'Soft Graphite Pencil', 'Soft Pastel Texture', 'Stippling', 'Technical Pen', 'Tombow Dual Brush', 'Wax Crayon', 'Wax Crayon Texture'
    ]
  },
  {
    name: '1. CARICATURA & PERSONAGENS',
    items: [
      'Big Head Small Body', 'Bobblehead Doll', 'Classic Caricature', 'Comic Book Hero', 'Cute Chibi', 'Cybernetic Augmented Portrait', 'Disney Animation Look', 'Dreamworks Style', 'Emoji Style', 'Exaggerated Caricature', 'Funko Pop Style', 'GTA Loading Screen Art', 'Grotesque Art', 'Minimalist Line Caricature', 'Meme Character', 'Nendoroid Aesthetic', 'Political Cartoon Style', 'Q Version', 'Sin City Noir Style', 'Simpsonized', 'South Park Style', 'Studio Ghibli Character', 'Super Deformed (SD)', '3D Pixar Style', 'Vector Portrait'
    ]
  },
  {
    name: '2. ESTILO ARTÍSTICO',
    items: [
      'Abstract Expressionism', 'Afrofuturism', 'Alfredo Volpi', 'Anime', 'Art Brut', 'Art Deco', 'Art Nouveau', 'Atompunk', 'Bauhaus', 'Baroque', 'Beatriz Milhazes', 'Biopunk', 'Biomechanical', 'Brazilian Modernism', 'Brutalism', 'Cândido Portinari', 'Cel Shading', 'Chibi Style', 'Chinese Ink Painting', 'Clockpunk', 'Concept Art', 'Constructivism', 'Cyberdelic', 'Cyberpunk', 'Dadaism', 'Dark Fantasy', 'De Stijl', 'Dieselpunk', 'Disney Style', 'Expressionism', 'Fauvism', 'Fluxus', 'Folk Art', 'Futurism', 'Ghibli Style', 'Glitch Art', 'Gothic Art', 'Graffiti', 'Grimdark', 'High Fantasy', 'Hyperrealism', 'Impressionism', 'Kinetic Art', 'Korean Illustration', 'Low Poly', 'Lowbrow Art', 'Macabre Art', 'Magic Realism', 'Manga', 'Mannerism', 'Maximalism', 'Memphis Design', 'Minimalism', 'Mythpunk', 'Naive Art', 'Nanopolypunk', 'Neo-Baroque', 'Neo-Geometric', 'Neo-Impressionism', 'Neo-Pop', 'Nowpunk', 'Op Art', 'Oriental Art', 'Outsider Art', 'PIXAR Style', 'Pointillism', 'Polaroid', 'Pop Art', 'Pop Surrealism', 'Post-Impressionism', 'Pre-Raphaelite', 'Psychedelic Art', 'Rayonism', 'Realism', 'Renaissance', 'Retrofuturism', 'Retrowave', 'Rococo', 'Romero Britto', 'Romanticism', 'Sacred Geometry', 'Sci-Fi', 'Social Realism', 'Solarpunk', 'Steampunk', 'Street Art', 'Street Photography', 'Stencil Art', 'Studio Ghibli Style', 'Suprematism', 'Surrealism', 'Swiss Style', 'Symbolism', 'Synthwave', 'Tarsila do Amaral', 'Tattoo Flash Art', 'Toon Shading', 'Ukiyo-e', 'Vaporwave', 'Visionary Art'
    ]
  },
  {
    name: '3. GRADUAÇÃO DE CORES',
    items: [
      '35mm Film Grain', 'Analogous Colors', 'Anamorphic LUT', 'ARRI Alexa Look', 'Black & White', 'Cinematic Color Grading', 'Color Field', 'Complementary Colors', 'Cool Tones', 'Film Noir Grading', 'Golden Hour Grading', 'Grayscale', 'High Contrast', 'High Key', 'Hollywood Lighting', 'Kodak Portra Emulation', 'Lens Flare Grading', 'Low Contrast', 'Low Key', 'Matrix Green', 'Monochromatic', 'Muted Colors', 'Orange & Teal', 'Red Digital Camera Profile', 'Rembrandt Lighting', 'Sepia Tones', 'Split Toning', 'Teal and Orange', 'Three-Point Lighting', 'Triadic Harmony', 'Vibrant Colors', 'Vintage Film Look', 'Warm Tones'
    ]
  },
  {
    name: '4. TIPO DE ARTE / MÉDIUM',
    items: [
      '3D Render', 'Acrylic on Canvas', 'Acrylic Painting', 'Airbrush Art', 'Anatomical Drawing', 'Architectural Drawing', 'Arnold Render', 'Batik', 'Blender Render', 'Blown Glass', 'Blueprint Style', 'Book Cover', 'Bronze Sculpture', 'Byzantine Icon', 'CAD Drawing', 'Ceramic Art', 'Ceramic Pottery Style', 'Charcoal Drawing', 'Charcoal Painting', 'Charcoal Sketch', 'Children\'s Book Illustration', 'Chinese Ink Painting', 'Clay Render', 'Collage Art', 'Colored Pencil Drawing', 'Comic Book', 'Comic Strip', 'Concept Sketch', 'Conté Crayon Drawing', 'Corona Renderer', 'Cross-stitch Art', 'Cycles Render', 'Digital Art', 'Digital Collage', 'Digital Embroidery', 'Digital Illustration', 'Digital Painting', 'Editorial Illustration', 'Embroidery Texture', 'Encaustic Painting', 'Encaustic Wax', 'Etching', 'Fabric Art', 'Fashion Illustration', 'Fashion Sketch', 'Fiber Art', 'Fine Liner Drawing', 'Finger Painting', 'Fresco Painting', 'Game Asset Art', 'Glass Art', 'Glass Blown Art', 'Gouache', 'Graphic Novel', 'Grease Pencil Animation Frame', 'Graphite Drawing', 'Hand-drawn', 'Hot Pressed Paper', 'Ice Sculpture Aesthetic', 'Icon Painting', 'Illustration', 'Impasto Technique', 'Industrial Design', 'Ink Drawing', 'Isometric Render', 'Japanese Woodblock', 'KeyShot Render', 'Kinetic Sculpture', 'Kirigami', 'Kraft Paper Drawing', 'Lampwork Glass', 'Layered Papercut', 'Letterpress', 'Light Novel Illustration', 'Linocut Print', 'Lithography', 'Low Poly Render', 'Magazine Cover', 'Manga Page', 'Marker Drawing', 'Matte Painting', 'Medical Illustration', 'Mezzotint', 'Miniature Painting', 'Mixed Media Collage', 'Mosaic Tile Art', 'Motion Comic Frame', 'Motion Design Still', 'Nanite Render', 'Narrative Collage', 'Needle Felted', 'Neo-Traditional Tattoo', 'Newspaper Art', 'Newspaper Collage', 'NFT Collectible Art', 'Oil Painting', 'Oil Pastel', 'Origami Paper Art', 'Painting', 'Palette Knife Painting', 'Papier-mâché', 'Paper Art', 'Paper Folding', 'Paper Quilling', 'Papercut Animation', 'Pastel Drawing', 'Path Tracing Render', 'Pattern Design', 'Pencil Drawing', 'Performance Art', 'Perspective Drawing', 'Photomontage Collage', 'Photography', 'Photojournalism', 'Picture Book Art', 'Pixel Art', 'Point Cloud Render', 'Political Cartoon', 'Porcelain Art', 'Portrait Painting', 'Portrait Photography', 'Poster Art', 'Pottery', 'Pre-Raphaelite Painting', 'Print', 'Printmaking', 'Product Photography', 'Propaganda Poster', 'Prop Design', 'Quilting', 'Raku Firing', 'Raster Illustration', 'Redshift Render', 'Religious Icon', 'Render', 'Rendering', 'Renaissance Painting', 'Risograph Print', 'Sand Art', 'Sand Sculpture', 'Scale Model Painting', 'Scientific Illustration', 'Scratchboard Art', 'Screen Print', 'Sculpture', 'Sequential Art', 'Sfumato Technique', 'Silkscreen Print', 'Silverpoint Drawing', 'Sketch', 'Soft Pastel', 'Solarpunk Art', 'Spray Paint Art', 'Spray Paint Can Art', 'Stained Glass Art', 'Sticker Art', 'Stone Carving', 'Stone Sculpture', 'Storyboard Art', 'Storyboard Frame', 'Street Graffiti', 'Street Photography', 'Studio Ghibli Background', 'Sumi-e Painting', 'Super Deformed Art', 'Surrealist Painting', 'Symbolic Painting', 'Synthetic Cubism Painting', 'Technical Blueprint', 'Technical Drawing', 'Technical Illustration', 'Technical Pen Drawing', 'Tempera Painting', 'Terracotta Sculpture', 'Textile Art', 'Texture Drawing', 'Thumbnail Sketch', 'Toon Shading Render', 'Traditional Tattoo', 'Trading Card Art', 'Trompe L\'oeil Painting', 'Typography Design', 'Ukiyo-e Print', 'UI/UX Mockup', 'Unreal Engine Render', 'V-Ray Render', 'Vector Art', 'Vector Illustration', 'Vehicle Design', 'Verdaille Technique', 'Vignette Effect', 'Vintage Poster', 'Vinyl Record Cover', 'Visual Novel CG', 'Voxel Art', 'Warhammer Style Painting', 'Watercolor Painting', 'Weapon Design', 'Webtoon Panel', 'Wet-on-Wet Technique', 'Wood Carving', 'Woodcut Print', 'Woodblock Print', 'YA Novel Cover', 'Zine Art'
    ]
  },
  {
    name: '5. QUALIDADE / RESOLUÇÃO',
    items: [
      '12K', '16K', '2K', '32K', '4K', '6K', '8K', 'Award-Winning', 'Bokeh Depth of Field', 'Best Quality', 'Crisp Edges', 'Depth of Field', 'Dolby Vision', 'Full HD', 'Gallery Quality', 'HDR', 'HDR10', 'HDR10+', 'High Resolution', 'Hyper-Detailed', 'IMAX Resolution', 'Intricate Details', 'Intricately Detailed', 'Lumen GI', 'Masterpiece', 'Micro-Detail', 'Museum Quality', 'Nanite Tessellation', 'Octane Render Quality', 'Path Tracing', 'Photorealistic', 'Photorealistic Rendering', 'Pin-sharp Focus', 'Ray-Traced Lighting', 'Raw File', 'Ray-Traced', 'Sharp Focus', 'Ultra HD', 'Ultra High Resolution', 'Ultra-Detailed', 'Unreal Engine 5'
    ]
  },
  {
    name: '6. CAMERA & LENS',
    items: [
      'Wide Angle Lens', 'Telephoto Lens', 'Fisheye Lens', 'Macro Lens', 'Prime Lens', 'Zoom Lens', '35mm Film', '85mm Lens', '100mm Lens', 'Circular Fisheye Lens', 'Rectilinear Lens', 'Shallow Depth of Field', 'Deep Depth of Field', 'Bokeh Effect'
    ]
  },
  {
    name: '7. TIPOGRAFIA & FONTES',
    items: [
      'FontStudio', 'TypeLettering', 'Cool Text Maker', 'DepthText', 'Custom Typography', 'Handlettering', 'Script Font', 'Serif Typeface', 'Sans Serif', 'Display Font', 'Retro Typewriter', 'Neon Signage Font', 'Graffiti Typography', 'Art Deco Letters', 'Bauhaus Typography', 'Vintage Script', 'Brush Script', 'Block Letters', 'Bubble Letters', 'Stencil Font', 'Monospace Code Font', 'Calligraphy Brush', 'Embossed Letters', 'Chrome Letters', 'Gold Leaf Text'
    ]
  },
  {
    name: '8. EFEITOS DE TEXTO AVANÇADOS',
    items: [
      '3D Extruded Text', 'Neon Glow Effect', 'Chrome Reflection', 'Holographic Text', 'Gradient Text Fill', 'Embossed 3D Letters', 'Shadow Drop Text', 'Outline Stroke Text', 'Bevel Emboss', 'Inner Glow', 'Outer Glow', 'Perspective Text Warp', 'Curved Text Arch', 'Waveform Text Distortion', 'Glitch Text Effect', 'Vaporwave Text Glitch', 'Retro CRT Text Scanlines', 'Fire Text Effect', 'Water Rippling Text', 'Smoke Text Dispersion', 'Particle Text Explosion', 'Matrix Falling Code Text', 'Braille Texture Text', 'Morse Code Dots', 'Binary Code Text', 'Emoji Text Mosaic', 'Pixelated Font Effect', 'Low Poly Text', 'Fractal Text Pattern', 'Neural Network Text Generation'
    ]
  },
  {
    name: '9. ESTAMPAS & QUOTES',
    items: [
      'Motivational Quote Design', 'Inspirational Typography Poster', 'T-Shirt Quote Print', 'Sticker Text Art', 'Phone Case Typography', 'Mug Quote Design', 'Notebook Cover Text', 'Wall Art Typography', 'Book Spine Title', 'Album Cover Type', 'Movie Poster Title Text', 'Game UI Font', 'App Icon Lettering', 'Logo Typography', 'Brand Wordmark', 'Slogan Badge Design', 'Hashtag Art', 'Meme Text Overlay', 'Social Media Quote Graphic', 'Instagram Story Text', 'YouTube Thumbnail Title', 'Podcast Cover Type', 'Webinar Title Slide', 'Course Header Typography', 'E-book Chapter Title', 'Neurodiversity Quote Design', 'Autism Awareness Text Art', 'Masking Metaphor Typography', 'Hyperfocus Mantra Print'
    ]
  },
  {
    name: '10. ESTILOS CLÁSSICOS DE HQ',
    items: [
      'HQ Americana Clássica', 'HQ Marvel Style', 'DC Comics Look', 'Golden Age Comics', 'Silver Age Comics', 'Bronze Age Comics', 'Modern Age Comics', 'Image Comics Style', 'Dark Horse Comics', 'Vertigo Style', 'Sin City Noir', 'Frank Miller Aesthetic', 'Watchmen Graphic Novel', 'Sandman Style', 'Hellboy Aesthetic', 'Batman The Dark Knight Returns', 'Wolverine Comic Art', 'Spider-Man Ditko Style', 'Superman Golden Age', 'Batman Detective Comics', 'X-Men Jim Lee Style', 'Avengers Epic Splash Page', 'Justice League Cosmic', 'Teenage Mutant Ninja Turtles Mirage Style', 'Spawn McFarlane Style'
    ]
  },
  {
    name: '11. ESTILOS EUROPEUS & MANGA',
    items: [
      'BD Franco-Belga', 'Tintin Hergé Style', 'Asterix Uderzo Style', 'Blake and Mortimer', 'Spirou Style', 'Lucky Luke', 'Corto Maltese', 'Blueberry Western', 'Diabolik Italian', 'Tex Willer', 'Japanese Manga B&W', 'Shonen Jump Style', 'Seinen Realistic Manga', 'seinen Style', 'Josei Emotional Manga', 'Kodomo Children\'s Manga', 'One-Punch Man Style', 'Attack on Titan Isayama Style', 'Berserk Miura Style', 'Vagabond Takehiko Inoue Style'
    ]
  },
  {
    name: '12. TÉCNICAS & COMPOSIÇÃO HQ',
    items: [
      'Comic Book Panel Layout', '9-Panel Grid Layout', 'Splash Page Composition', 'Double Page Spread', 'Inking with Brush Pen', 'Crosshatching Inks', 'Speed Lines Action', 'Impact Stars SFX', 'Thought Bubble Design', 'Speech Bubble Style', 'Onomatopoeia Design', 'Kirby Dots Energy', 'Halftone Dots Printing', 'Lettering Simoncelli Style', 'Comic Book Lettering', 'Bold SFX Letters', 'Dynamic Panel Angles', 'Dutch Angle Panels', 'Widescreen Cinematic Panels', 'Manga Gutter Style', 'European Clean Line Style', 'American Crosshatch Style', 'Japanese Screen Tone Style', 'Sequential Narrative Flow', 'Cliffhanger Panel Design', 'Reveal Panel Structure', 'Montage Panel Sequence', 'Hero Pose Iconic', 'Villain Silhouette Design'
    ]
  },
  {
    name: '13. ESTILOS CINEMATOGRÁFICOS',
    items: [
      'Cinematic Frame', 'Movie Poster Composition', 'Film Still Photography', 'Director\'s Vision Frame', 'Widescreen 2.35:1', 'IMAX Horizontal', 'Vertical Film Strip', 'Letterbox Black Bars', 'Anamorphic Lens Flares', 'Panavision VistaVision', 'Technicolor Film Look', 'Kodak Vision3 Film', 'ARRI Alexa LF', 'Red Dragon 8K', 'Epic Cinematic Scope', 'Blockbuster Title Card', 'Hollywood Premiere Poster', 'Festival Palme d\'Or Poster', 'Oscar Best Picture Poster', 'Directors Cut Poster', 'Criterion Collection Cover', 'BluRay Art Cover', 'VHS Cover Art', '35mm Film Leader', 'Film Grain Overlay', 'Cel Animation Frame', 'Rotoscope Animation', 'Claymation Stop Motion', 'Cutout Paper Animation', 'Motion Graphics Frame', 'VFX Matte Painting', 'Digital Intermediate Frame', 'Color Timed Frame', 'LUT Applied Image', 'DaVinci Resolve Grade'
    ]
  },
  {
    name: '14. TÉCNICAS TRADICIONAIS BRASILEIRAS',
    items: [
      'Xilogravura Nordestina', 'Literatura de Cordel Ilustração', 'Azulão de Pernambuco', 'Pintura Ingênua Brasileira', 'Arte Sertaneja', 'Cangaço Iconografia', 'Lampião Estilizado', 'Retratos de Lampião', 'Forró Visual Identity', 'Folia de Reis Cartaz', 'Bumba Meu Boi Placa', 'Maracatu Papelão', 'Caboclo de Lança', 'Catira Performance Art', 'Congada Pintura', 'Festas Juninas Cartaz', 'São João Fogueira Scene', 'Fartura Mesa Paulista', 'Viola Caipira Illustration', 'Cururu Illustration', 'Moda de Viola Sheet Music Cover', 'Sertanejo Universitário Poster', 'Araripe Mané Figure', 'Cordelista Portrait', 'Sudene Development Posters', 'Nordestino Migration Scenes', 'Secas Nordestinas Posters', 'Retratos Lampião', 'Cangaceiro Silhouette', 'Alagoano Sertão Art'
    ]
  },
  {
    name: '15. ESTILOS ESPIRITUAIS/MÍSTICOS',
    items: [
      'Visionary Art', 'Psychedelic Shamanic Vision', 'Ayahuasca Ceremony Illustration', 'Sacred Plant Medicine Art', 'Third Eye Pineal Gland Activation', 'Merkaba Sacred Geometry', 'Flower of Life Pattern', 'Metatron Cube', 'Sri Yantra Mandala', 'Kabbalah Tree of Life', 'Sephirot Diagram Art', 'Chakra Activation Illustration', 'Kundalini Serpent Rising', 'Aura Field Visualization', 'Energy Vortex Painting', 'Crystal Grid Layout', 'Lemurian Seed Crystal', 'Atlantean Technology Art', 'Akashic Records Access', 'Stargate Portal Art', 'Light Language Symbols', 'Pleiadian Contact Art', 'Arcturian Healing Grid', 'Sirian Star Seeds', 'Lyran Feline Ancestors', 'Andromedan Contact', 'Sirian Blue Beings', 'Crystal Skulls Art', 'Singing Bowl Mandala', 'Tibetan Singing Bowl', 'Quartz Crystal Programming', 'Orgone Pyramid Design', 'Shungite Protection Grid'
    ]
  },
  {
    name: '16. GAME ART & PIXEL',
    items: [
      'Game Concept Art', 'Character Turnaround Sheet', 'Environment Concept Art', 'Weapon Concept Sheet', 'Vehicle Blueprint Art', 'UI HUD Design', 'Game Logo Typography', 'Achievement Icon Set', 'Loading Screen Art', 'Main Menu Background', 'Pixel Art 8-bit', 'Pixel Art 16-bit', 'Pixel Art 32-bit', 'Isometric Game Art', 'Top-Down RPG Art', 'Platformer Level Art', 'Metroidvania Map Art', 'Roguelike Dungeon Art', 'Strategy Game UI', 'MOBA Hero Portrait', 'Battle Royale Drop Screen', 'Loot Box Art', 'Gacha Character Banner', 'Trading Card Game Art', 'Digital Trading Card', 'NFT Game Asset', 'Play-to-Earn Character', 'Web3 Game Avatar', 'Metaverse Land Plot', 'Virtual World Environment', 'VR Headset View', 'AR Filter Frame', 'Game Trailer Thumbnail'
    ]
  },
  {
    name: '17. REDES SOCIAIS & MARKETING',
    items: [
      'Instagram Post Template', 'Instagram Story Frame', 'Instagram Reels Thumbnail', 'YouTube Thumbnail 16:9', 'YouTube Channel Art', 'TikTok Vertical Video Frame', 'Twitter Header Art', 'LinkedIn Post Graphic', 'Facebook Ad Template', 'Pinterest Pin Vertical', 'Snapchat Geofilter', 'Twitch Stream Overlay', 'Streamer Webcam Frame', 'Discord Server Banner', 'Telegram Sticker Pack', 'WhatsApp Status Frame', 'Clubhouse Room Art', 'Reddit Post Graphic', 'Tumblr Dashboard Art', 'Snapchat Story Frame', 'Instagram Carousel Post', 'LinkedIn Carousel Post', 'Twitter Thread Header', 'YouTube End Screen', 'YouTube Community Post', 'Twitch Panel Art', 'Streamlabs OBS Overlay', 'Facebook Cover Photo', 'Google My Business Header', 'Etsy Shop Banner', 'Shopify Product Mockup', 'Print-on-Demand Mockup', 'Redbubble Sticker Design', 'Society6 Art Print Mockup'
    ]
  },
  {
    name: '18. ESTAMPAS DE CAMISETAS DE ANIME',
    items: [
      'Anime T-Shirt Design', 'Streetwear Anime Style', 'Aesthetic Anime Apparel', 'Vaporwave Anime Print', 'Minimalist Anime Graphic', 'Cyberpunk Anime Streetwear', 'Japanese Manga Shirt', 'Retro 90s Anime Tee', 'Shonen Jump Apparel', 'Seinen Dark Graphic Tee', 'Kawaii Pastel Anime Clothing', 'Chibi Character Shirt', 'Iconic Anime Scene Print', 'Mecha Robot Apparel', 'Magical Girl Graphic', 'Samurai Anime Streetwear', 'Ninja Scroll Print Tee', 'Cybernetic Girl Tee', 'Glitch Art Anime Shirt', 'Kanji Text Typography Design', 'Calligraphy Anime Tee', 'Bold Outlined Anime Graphic', 'Halftone Manga Print', 'Screen Print Aesthetic', 'High Contrast Anime Design', 'Silhouette Anime Art', 'Vector Anime Illustration', 'Clean Line Art Anime', 'Distressed Vintage Anime Tee', 'Bootleg Anime Shirt Design', 'Urban Otaku Fashion', 'Harajuku Style Apparel', 'Oversized Anime Graphic Tee', 'Limited Edition Anime Merch', 'Hypebeast Anime Collection'
    ]
  },
  {
    name: '19. FOTOS REALISTAS DE PESSOAS',
    items: [
      'Hyper-realistic Human Portrait', 'Photorealistic Skin Texture', 'Close-up Facial Details', 'Macro Eyes Photography', 'Pores and Fine Lines', 'Natural Skin Imperfections', 'Professional Studio Lighting', 'Cinematic Portrait Lighting', 'Rembrandt Lighting Setup', 'Soft Box Lighting', 'Natural Window Light', 'Golden Hour Skin Glow', 'Authentic Facial Expression', 'Candid Human Emotion', 'Diverse Ethnicities Portrait', 'Elder Person Wrinkles', 'Child Innocence Portrait', 'Youthful Vitality Shot', 'Detailed Hair Stands', 'Realistic Eye Reflection', 'Depth of Field Portrait', 'F/1.8 Bokeh Background', '85mm Lens Compression', '4k Resolution Human Photo', '8k Ultra-HD Details', 'National Geographic Style Portrait', 'Fashion Editorial Photography', 'Street Portraiture', 'High-Fashion Model Shot', 'Raw Unedited Look', 'Documentary Style Photography', 'Lifelike Human Rendering', 'Subsurface Scattering Skin', 'Realistic Sweat Drops', 'Wet Hair Detail', 'Freckles and Moles Texture', 'Bearded Man Portrait', 'Mature Woman Elegance', 'Professional Corporate Headshot', 'Sports Action Portrait'
    ]
  },
  {
    name: '20. FOTOS REALISTAS DE PAISAGENS E NATUREZA',
    items: [
      'Photorealistic Landscape Photography', 'Ultra-HD Nature Scene', 'Breathtaking Mountain Range', 'Serene Forest Landscape', 'Crystal Clear Lake Reflection', 'Majestic Waterfall Shot', 'Rolling Green Hills', 'Vast Desert Dunes', 'Coastal Beach Horizon', 'Tropical Island Paradise', 'Arctic Glaciers and Ice', 'Volcanic Eruption Scene', 'Dense Rainforest Canopy', 'Savanna Wildlife Habitat', 'Flowing River Long Exposure', 'Sunset Over Ocean', 'Sunrise in the Mountains', 'Foggy Morning Woods', 'Autumn Forest Colors', 'Spring Bloom Meadow', 'Winter Snow-capped Peaks', 'Night Sky Milky Way', 'Aurora Borealis over Tundra', 'Thunderstorm and Lightning', 'Double Rainbow Landscape', 'Macro Nature Details', 'Dew Drops on Leaves', 'Intricate Flower Petals', 'Forest Floor Mushrooms', 'Bark Texture Close-up', 'Realistic Water Ripples', 'Underwater Coral Reef', 'Deep Sea Environment', 'Cave Stalactites and Stalagmites', 'Grand Canyon Vista', 'Yosemite National Park Style', 'Swiss Alps Scenery', 'Amazon Rainforest Depth', 'Sahara Desert Vastness', 'Great Barrier Reef Underwater'
    ]
  },
  {
    name: '21. FOTOS REALISTAS DE CIDADES E ARQUITETURA',
    items: [
      'Hyper-realistic Urban Photography', 'City Skyline at Night', 'Neon Lights Cityscape', 'Busy Metropolitan Street', 'Modern Skyscraper Architecture', 'Glass Facade Reflections', 'Historic Old Town Square', 'European Cobblestone Alley', 'Brutalist Concrete Building', 'Gothic Cathedral Details', 'Ancient Greek Ruins', 'Futurist City Infrastructure', 'Underground Subway Station', 'Rooftop View Panorama', 'Rain-soaked City Streets', 'Puddle Reflections Urban', 'Cyberpunk Night City', 'Futuristic Smart City', 'Industrial Warehouse District', 'Abandoned Urban Decay', 'Luxury Penthouse Interior', 'Minimalist Modern Living Room', 'Cozy Rustic Cabin Interior', 'Grand Opera House Hall', 'Art Deco Building Style', 'High-Tech Laboratory', 'Space Station Habitat', 'Underwater City Concept', 'Aerial Drone City Shot', 'Bird\'s Eye View Urban', 'Narrow Tokyo Streets', 'New York Times Square Vibes', 'Paris Eiffel Tower Scene', 'London Big Ben View', 'Dubai Modernity Architecture', 'Venetian Canal Scene', 'Rome Colosseum Detail', 'San Francisco Golden Gate', 'Moscow Red Square', 'Rio de Janeiro Favela Vista'
    ]
  },
  {
    name: '22. FOTOS REALISTAS DE VEÍCULOS E TECNOLOGIA',
    items: [
      'Hyper-realistic Car Photography', 'Luxury Supercar Shot', 'Vintage Classic Car', 'Rugged Off-road 4x4', 'Sleek Electric Vehicle', 'Formula 1 Race Car', 'Motorcycle Action Shot', 'Futuristic Concept Bike', 'Commercial Airplane Takeoff', 'Private Jet Interior', 'Massive Cargo Ship', 'Luxury Yacht at Sea', 'High-Speed Bullet Train', 'Vintage Steam Locomotive', 'SpaceX Rocket Launch', 'Mars Rover Surface', 'Futuristic Mecha Robot', 'Humanoid Android Detail', 'Advanced PC Gaming Setup', 'Quantum Computer Core', 'Cybernetic Prosthetic Arm', 'Holographic Interface Tech', 'Drone Delivery System', 'Industrial Robotic Arm', 'Satellite Orbiting Earth', 'Vintage Camera Collection', 'High-Tech Wristwatch', 'Smartphone Macro Detail', 'Smart Glasses Tech', 'Virtual Reality Headset', 'Microchip Circuit Board', 'Engine Parts Detail', 'Polished Chrome Finish', 'Carbon Fiber Texture', 'Matte Black Vehicle Paint', 'Speed Motion Blur', 'Drifting Car Smoke', 'Night Racing Neon', 'Formula E Technology', 'Steampunk Machine Detail'
    ]
  },
  {
    name: '23. BARROCO BRASILEIRO',
    items: [
      'Barroco Mineiro', 'Aleijadinho Style', 'Mestre Ataíde', 'Barroco Carioca', 'Barroco Baiano', 'Escultura Barroca Brasileira', 'Talha Dourada', 'Anjo Barróco', 'Profeta Aleijadinho', 'Passos da Paixão', 'Igrejas Rococo Mineiro', 'Ouro Barroco'
    ]
  },
  {
    name: '24. MODERNISMO BRASILEIRO',
    items: [
      'Semana de 22', 'Tarsila do Amaral', 'Anita Malfatti', 'Oswald de Andrade', 'Cândido Portinari', 'Di Cavalcanti', 'Lasar Segall', 'Vicente do Rego Monteiro', 'Alfredo Volpi', 'Pancetti', 'Ciccillo', 'Djanira', 'Romero Britto (Neocubista Pop)', 'Pop Art Brasileiro', 'Happy Art Movement', 'Britto Colorido', 'Britto Geométrico', 'Traço Brito Preto', 'Sorriso Britto', 'Formas Geométricas Britto', 'Vitral Britto', 'Grafite Pop Britto'
    ]
  },
  {
    name: '25. CONCRETISMO & NEOCONCRETISMO',
    items: [
      'Concretismo Brasileiro', 'Neoconcretismo', 'Lygia Clark', 'Hélio Oiticica', 'Lygia Pape', 'Ivan Serpa', 'Aluísio Carvão', 'Amílcar de Castro', 'Sérgio Camargo', 'Waldemar Cordeiro', 'Lothar Charoux', 'Hércules Barzotti', 'Luís Sacilotto', 'Francisco Homem', 'Lauro Lescher'
    ]
  },
  {
    name: '26. TÉCNICAS POPULARES BRASILEIRAS',
    items: [
      'Xilogravura Nordestina', 'Literatura de Cordel', 'Azulão Pernambucano', 'Pintura Ingênua', 'Arte Sertaneja', 'Cangaço Iconografia', 'Lampião Estilizado', 'Forró Visual', 'Folia de Reis', 'Bumba Meu Boi', 'Maracatu Papelão', 'Catira Art', 'Congada Pintura', 'Festas Juninas', 'São João Fogueira'
    ]
  },
  {
    name: '27. ARTE CONTEMPORÂNEA BRASILEIRA',
    items: [
      'Nova Figuração', 'Beatriz Milhazes', 'Vik Muniz', 'Adriana Varejão', 'Rivane Neuenschwander', 'Cildo Meireles', 'Tunga', 'Jac Leirner', 'José Bechara', 'Paulo Nazareth', 'Laura Erber', 'Berna Reale', 'Jonathas de Andrade', 'Romero Britto Pop Gallery', 'Britto Miami Style', 'Britto International', 'Arte Otimista Brasileira', 'Cores Tropicais Britto', 'Happy Art Brasil'
    ]
  }
];

export const ASPECT_RATIOS: { label: string; value: AspectRatio }[] = [
  { label: '1:1 Square', value: '1:1' },
  { label: '16:9 Cinema', value: '16:9' },
  { label: '9:16 Mobile', value: '9:16' },
  { label: '4:3 Classic', value: '4:3' },
  { label: '3:4 Portrait', value: '3:4' },
  { label: '21:9 UltraWide', value: '21:9' }
];

export const NEGATIVE_DEFAULT = 'blurry, low quality, low resolution, watermark, logo, text, bad anatomy, disfigured, cropped';

export const NEGATIVE_CATEGORIES = [
  {
    name: 'Qualidade & Técnica',
    tags: ['Blurry', 'Low Quality', 'Low Res', 'Jpeg Artifacts', 'Pixelated', 'Grainy', 'Out of focus', 'Motion blur']
  },
  {
    name: 'Anatomia & Humano',
    tags: ['Bad Anatomy', 'Extra Limbs', 'Missing Fingers', 'Deformed hands', 'Mutated', 'Malformed', 'Disfigured face']
  },
  {
    name: 'Artistic Style Contradictions',
    tags: ['Anachronism', 'Inconsistent lighting', 'Stylization in realism', 'Cartoonish in photo', 'Flat colors in 3D']
  },
  {
    name: 'Compositional Issues',
    tags: ['Off-center', 'Unbalanced', 'Busy background', 'Cropped subject', 'Tilted perspective', 'Extreme close-up']
  },
  {
    name: 'Unwanted Elements',
    tags: ['Watermark', 'Text', 'Logo', 'Signature', 'Frame', 'Border', 'Canvas frame', 'Plastic skin']
  }
];

export const NEGATIVE_TAGS = NEGATIVE_CATEGORIES.flatMap(c => c.tags);
