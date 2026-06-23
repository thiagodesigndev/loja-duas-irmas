import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Search, 
  ShoppingBag, 
  User, 
  Sparkles, 
  Smile, 
  Activity, 
  Flame, 
  Heart, 
  Truck, 
  CreditCard, 
  ShieldCheck, 
  Star, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Minus, 
  Trash2, 
  Copy, 
  Check, 
  CheckCircle2, 
  ArrowRight, 
  Lock, 
  Filter, 
  Info, 
  Eye, 
  ShoppingBag as BagIcon,
  Tag
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS, HERO_SLIDES, CATEGORIES } from './data';
import { Product, CartItem } from './types';

const BANNERS = [
  "https://i.imgur.com/vZL9Oyk.png",
  "https://i.imgur.com/4g8lIRK.png",
  "https://i.imgur.com/F4fPPW9.png",
  "https://i.imgur.com/EwX7fZ0.png"
];

export default function App() {
  // --- Estados do Aplicativo ---
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');

  // --- Refs para Scroll das Prateleiras ---
  const offersRef = useRef<HTMLDivElement>(null);
  const bestSellersRef = useRef<HTMLDivElement>(null);
  const makeupRef = useRef<HTMLDivElement>(null);
  const skincareRef = useRef<HTMLDivElement>(null);
  const fitnessRef = useRef<HTMLDivElement>(null);

  const scroll = (ref: React.RefObject<HTMLDivElement | null>, direction: 'left' | 'right') => {
    if (ref.current) {
      const scrollAmount = 320; // card width + gap
      ref.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeModalImage, setActiveModalImage] = useState<string | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (selectedProduct) {
      setActiveModalImage(selectedProduct.image || null);
    } else {
      setActiveModalImage(null);
    }
  }, [selectedProduct]);

  // Carregar categoria a partir da URL no carregamento inicial
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('category');
    if (cat) {
      const decoded = decodeURIComponent(cat);
      if (['Skin Care', 'Maquiagem', 'Cremes', 'Perfumaria', 'Roupas', 'Joias', 'Todos'].includes(decoded)) {
        setSelectedCategory(decoded);
        setTimeout(() => {
          const el = document.getElementById('vitrine-produtos');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 300);
      }
    }
  }, []);
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [copiedCoupon, setCopiedCoupon] = useState(false);
  const [userAccountOpen, setUserAccountOpen] = useState(false);
  
  // Confirmação de pedido simulado
  const [isOrderCompleted, setIsOrderCompleted] = useState(false);
  
  // Toasts
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  // Auto-play do Hero Carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % BANNERS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Mostrar Toast temporário
  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  // Copiar Cupom
  const copyCouponToClipboard = () => {
    navigator.clipboard.writeText('BENVINDA');
    setCopiedCoupon(true);
    showToast('Cupom "BENVINDA" copiado com sucesso! 🎉', 'success');
    setTimeout(() => setCopiedCoupon(false), 2500);
  };

  // --- Funções do Carrinho ---
  const addToCart = (product: Product, quantity: number = 1) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.product.id === product.id);
      if (existingItem) {
        showToast(`${quantity}x ${product.name} adicionado novamente à sacola!`);
        return prevCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      showToast(`1x ${product.name} adicionado à sacola! ✨`);
      return [...prevCart, { product, quantity }];
    });
  };

  const updateCartQuantity = (productId: string, delta: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.product.id === productId) {
            const nextQty = item.quantity + delta;
            return { ...item, quantity: nextQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  const removeFromCart = (productId: string, name: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
    showToast(`${name} removido da sacola.`, 'info');
  };

  // --- Cálculos de Preço ---
  const itemsQuantityCount = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.quantity, 0);
  }, [cart]);

  const subtotal = useMemo(() => {
    return cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  }, [cart]);

  const discountValue = useMemo(() => {
    if (couponApplied) {
      return subtotal * 0.1; // 10% off
    }
    return 0;
  }, [subtotal, couponApplied]);

  const total = useMemo(() => {
    return Math.max(0, subtotal - discountValue);
  }, [subtotal, discountValue]);

  // --- Aplicação Manual de Cupom ---
  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.toUpperCase().trim() === 'BENVINDA') {
      setCouponApplied(true);
      showToast('Cupom BENVINDA aplicado: 10% OFF garantido!', 'success');
    } else if (couponCode.trim() === '') {
      showToast('Por favor, digite um cupom.', 'info');
    } else {
      showToast('Cupom inválido ou expirado.', 'info');
    }
  };

  // --- Finalização do Pedido (Simulação CRO) ---
  const handleCompleteOrder = () => {
    setIsOrderCompleted(true);
    showToast('Pedido finalizado com sucesso! Parabéns! 🛍️', 'success');
    setTimeout(() => {
      setCart([]);
      setCouponApplied(false);
      setCouponCode('');
      setIsCartOpen(false);
      setIsOrderCompleted(false);
    }, 6000);
  };

  // --- Filtragem e Busca de Produtos ---
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      const matchCategory = selectedCategory === 'Todos' || item.category === selectedCategory;
      const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  const offersProducts = useMemo(() => {
    return filteredProducts.filter((product) => product.listPrice !== undefined && product.price < product.listPrice);
  }, [filteredProducts]);

  const bestSellerProducts = useMemo(() => {
    return filteredProducts.filter((product) => product.isBestSeller === true);
  }, [filteredProducts]);

  const makeupProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      const isMakeup = item.category === 'Maquiagem';
      const matchSearch = !searchQuery || 
                          item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
      return isMakeup && matchSearch;
    });
  }, [searchQuery]);

  const skincareProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      const isSkincare = item.category === 'Skin Care';
      const matchSearch = !searchQuery || 
                          item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
      return isSkincare && matchSearch;
    });
  }, [searchQuery]);

  const fitnessProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      const isFitness = item.category === 'Roupas';
      const matchSearch = !searchQuery || 
                          item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
      return isFitness && matchSearch;
    });
  }, [searchQuery]);

  // Função para retornar o ícone de categoria correto
  const renderCategoryIcon = (category: string, className: string = "w-5 h-5") => {
    switch (category) {
      case 'Skin Care': return <Sparkles className={className} />;
      case 'Maquiagem': return <Smile className={className} />;
      case 'Cremes': return <Activity className={className} />;
      case 'Perfumaria': return <Flame className={className} />;
      case 'Roupas': return <Heart className={className} />;
      case 'Joias': return <Star className={className} />;
      default: return <Sparkles className={className} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans antialiased text-[#1F1F1F] selection:bg-brand selection:text-white">
      
      {/* Toast Alert */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className={`fixed top-4 right-4 z-50 flex items-center gap-3 px-5 py-3.5 rounded-xl shadow-xl border ${
              toast.type === 'success' 
                ? 'bg-white border-[#D22B75]/20 text-[#1F1F1F]' 
                : 'bg-[#1F1F1F] border-neutral-700 text-white'
            }`}
          >
            {toast.type === 'success' ? (
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand/10 text-brand">
                <Check className="h-4 w-4 stroke-[3]" />
              </span>
            ) : (
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-neutral-800 text-neutral-300">
                <Info className="h-4 w-4" />
              </span>
            )}
            <p className="text-sm font-medium pr-1">{toast.message}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- NOT BAR / TOP BAR --- */}
      <div className="bg-[#1F1F1F] text-white text-xs font-medium py-2.5 px-4 text-center tracking-wide font-sans">
        <div className="max-w-7xl mx-auto flex justify-center items-center gap-2 flex-wrap">
          <span>COSMÉTICOS E ACESSÓRIOS DE ALTO PADRÃO • ENTREGAMOS EM TODO O BRASIL</span>
          <span className="hidden md:inline">|</span>
          <span className="text-brand font-bold uppercase tracking-wider flex items-center gap-1">
            <Tag className="w-3.5 h-3.5 inline" /> GANHE 10% OFF COM O CUPOM: <span className="underline decoration-2 font-poppins">BENVINDA</span>
          </span>
        </div>
      </div>

      {/* --- HEADER (TOPO DE PORTA-ENXERTO SIMÉTRICO) --- */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          
          {/* ROW 1: Logo, Grande Pesquisa, Conta e Sacola (Symmetrical Layout Sephora Style) */}
          <div className="h-16 md:h-20 flex items-center justify-between gap-3 md:gap-8">
            
            {/* Lado Esquerdo: LOGO */}
            <div className="flex items-center shrink-0">
              <a 
                href="#" 
                onClick={(e) => {
                  e.preventDefault();
                  setSelectedCategory('Todos');
                  setSearchQuery('');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-block hover:opacity-90 transition-opacity" 
                id="header-logo-link"
              >
                <img 
                  src="https://i.imgur.com/VXe4lV6.png" 
                  alt="Duas Irmãs Logo Oficial" 
                  className="h-12 w-auto sm:h-16 md:h-[76px] object-contain py-1"
                  referrerPolicy="no-referrer"
                />
              </a>
            </div>

            {/* Centro: CAIXA DE PESQUISA GRANDE */}
            <div className="flex-1 max-w-lg md:max-w-2xl relative mx-1 sm:mx-4 md:mx-8">
              <div className="relative w-full">
                <input 
                  type="text" 
                  placeholder="O QUE VOCÊ PROCURA?"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-[10px] sm:text-xs md:text-sm py-2 sm:py-2.5 pl-8 sm:pl-10 pr-8 bg-gray-50 border border-gray-200 rounded-full focus:outline-hidden focus:border-brand/60 focus:bg-white focus:ring-2 focus:ring-brand/10 transition-all font-sans tracking-wide uppercase"
                />
                <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 absolute left-3 sm:left-4 top-2.5 sm:top-3.5" />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 sm:right-4 top-2.5 sm:top-3.5 text-gray-400 hover:text-[#1F1F1F]"
                  >
                    <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Lado Direito: CONTA E SACOLA (sem palavra 'Sacola') */}
            <div className="flex items-center gap-1.5 sm:gap-3 md:gap-4 shrink-0">
              
              {/* Minha Conta Trigger */}
              <button 
                onClick={() => setUserAccountOpen(true)}
                className="flex items-center gap-1.5 p-1.5 sm:p-2 text-gray-700 hover:text-brand transition-all cursor-pointer rounded-full hover:bg-gray-50 shrink-0"
                aria-label="Minha Conta"
              >
                <User className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-[#1F1F1F]" />
                <span className="hidden md:inline text-[10px] lg:text-xs font-bold tracking-widest uppercase text-[#1F1F1F] pr-1">Minha Conta</span>
              </button>

              {/* Sacola de Compras - Somente o Ícone, sem o nome 'Sacola' */}
              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative flex items-center p-2 rounded-full hover:bg-pink-50/50 hover:text-brand transition-all cursor-pointer group shrink-0"
                aria-label="Sacola de Compras"
              >
                <div className="relative">
                  <ShoppingBag className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-[#1F1F1F] group-hover:text-brand transition-colors" />
                  {itemsQuantityCount > 0 && (
                    <motion.span 
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="absolute -top-1.5 -right-1.5 flex h-4.5 w-4.5 sm:h-5 sm:w-5 items-center justify-center rounded-full bg-brand text-[9px] sm:text-[10px] font-bold text-white shadow-md font-poppins"
                    >
                      {itemsQuantityCount}
                    </motion.span>
                  )}
                </div>
              </button>
            </div>

          </div>

          {/* ROW 2: MENU DE CATEGORIAS (Sephora Style, slightly smaller, elegant spacing) */}
          <div className="border-t border-gray-50/60 py-2.5 overflow-x-auto scrollbar-none">
            <nav className="flex items-center justify-start md:justify-center gap-4 sm:gap-6 md:gap-8 font-medium text-[10px] md:text-xs tracking-widest text-[#1F1F1F] min-w-max px-2">
              {['Skin Care', 'Maquiagem', 'Cremes', 'Perfumaria', 'Roupas', 'Joias'].map((cat) => {
                return (
                  <button 
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      const el = document.getElementById('vitrine-produtos');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`uppercase hover:text-brand transition-all duration-200 relative py-1.5 shrink-0 ${
                      selectedCategory === cat ? 'text-brand font-bold scale-102' : 'text-[#1F1F1F]/80 font-normal hover:scale-101'
                    }`}
                  >
                    {cat}
                    {selectedCategory === cat && (
                      <motion.div 
                        layoutId="underline" 
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand"
                      />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

        </div>
      </header>

      {/* Mobile Search Field (Expands on mobile for easy accessibility) */}

      <main>
        {/* --- HERO BANNER (CARROSSEL DE AUDIO OU IMAGENS REAIS DO BANNER) --- */}
        <section className="relative w-full overflow-hidden bg-white" id="hero-banner-carousel">
          <div className="w-full">
            <div className="relative w-full overflow-hidden group/carousel bg-gray-50">
              
              {/* Slides */}
              <div className="relative w-full overflow-hidden">
                <motion.div
                  className="flex w-full"
                  animate={{ x: `-${activeSlide * 100}%` }}
                  transition={{ type: "spring", stiffness: 150, damping: 22 }}
                >
                  {BANNERS.map((src, index) => (
                    <div key={src} className="w-full shrink-0">
                      <img
                        src={src}
                        alt={`Banner Duas Irmãs ${index + 1}`}
                        className="w-full h-auto select-none block"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  ))}
                </motion.div>
              </div>

              {/* Navigation Indicators */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-black/15 backdrop-blur-xs px-3 py-1.5 rounded-full">
                {BANNERS.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveSlide(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === activeSlide ? 'w-6 bg-brand' : 'w-2 bg-white/70 hover:bg-white'
                    }`}
                    aria-label={`Ir para slide ${index + 1}`}
                  />
                ))}
              </div>

              {/* Navigation Arrows */}
              <button
                onClick={() => setActiveSlide((prev) => (prev - 1 + BANNERS.length) % BANNERS.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-white/80 hover:bg-white text-[#1F1F1F] hover:text-brand flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-all shadow-md backdrop-blur-xs"
                aria-label="Slide anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setActiveSlide((prev) => (prev + 1) % BANNERS.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-white/80 hover:bg-white text-[#1F1F1F] hover:text-brand flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-all shadow-md backdrop-blur-xs"
                aria-label="Próximo slide"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

            </div>
          </div>
        </section>

        {/* --- SEÇÃO DE CATEGORIAS POPULARES --- */}
        <section className="py-16 bg-white border-b border-gray-100" id="categorias-populares">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            
            <div className="text-center max-w-xl mx-auto mb-12">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#1F1F1F] font-poppins uppercase">
                CATEGORIAS POPULARES
              </h2>
              <div className="h-1 w-14 bg-brand mx-auto mt-3 rounded-full"></div>
            </div>

            {/* Grid 6 Circles Symmetrical Layout */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8 justify-center items-center">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    const el = document.getElementById('vitrine-produtos');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="flex flex-col items-center group focus:outline-hidden"
                >
                  {/* Circle container - Beautiful empty slot or category image */}
                  <div className={`relative h-24 w-24 md:h-28 md:w-28 rounded-full flex items-center justify-center transition-all duration-300 transform group-hover:scale-105 group-hover:shadow-lg overflow-hidden bg-gray-50/60 ${
                    'image' in cat && cat.image 
                      ? 'border-2 border-gray-200 group-hover:border-brand shadow-xs' 
                      : 'border-2 border-dashed border-gray-300 group-hover:border-brand/60 hover:bg-pink-50/10'
                  }`}>
                    
                    {'image' in cat && cat.image ? (
                      <img 
                        src={cat.image} 
                        alt={cat.label} 
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      /* Category Placeholder (Aesthetic empty slot ready for image upload) */
                      <div className="absolute inset-0 rounded-full flex flex-col items-center justify-center p-3 text-center">
                        <div className="h-8 w-8 md:h-10 md:w-10 rounded-full bg-white text-brand flex items-center justify-center shadow-xs mb-1.5 border border-pink-50 group-hover:bg-brand group-hover:text-white transition-colors duration-300">
                          {renderCategoryIcon(cat.id, "w-4 h-4 md:w-5 md:h-5")}
                        </div>
                        
                        <div className="flex flex-col items-center gap-0.5">
                          <Plus className="w-2.5 h-2.5 text-gray-400 group-hover:text-brand transition-colors" />
                          <span className="text-[8px] md:text-[9px] font-mono text-gray-400 uppercase tracking-tight">
                            [Vazio: Foto]
                          </span>
                        </div>
                      </div>
                    )}

                  </div>

                  <span className="mt-4 font-bold tracking-wider text-xs md:text-sm uppercase text-[#1F1F1F] group-hover:text-brand transition-colors block font-sans">
                    {cat.label}
                  </span>
                  
                  <span className="text-[11px] text-gray-400 font-sans capitalize font-light">
                    {cat.count} produtos +
                  </span>
                </button>
              ))}
            </div>

          </div>
        </section>

        {/* --- VITRINE EM DESTAQUE (GRADES DE PRODUTOS - SHELVES SEPHORA STYLE) --- */}
        <section className="py-16 bg-white border-t border-gray-100" id="vitrine-produtos">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            
            {filteredProducts.length === 0 ? (
              <div className="text-center py-16 bg-gray-50 rounded-2xl border border-dashed border-gray-200 p-8">
                <Search className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                <p className="text-[#1F1F1F] font-semibold text-base mb-1">Nenhum cosmético encontrado</p>
                <p className="text-gray-400 text-xs max-w-xs mx-auto mb-4">Verifique se há erros de digitação ou tente redefinir sua busca.</p>
                <button 
                  onClick={() => { setSelectedCategory('Todos'); setSearchQuery(''); }}
                  className="px-5 py-2 bg-brand text-white rounded-full text-xs uppercase font-bold tracking-widest hover:bg-brand-dark transition-all"
                >
                  Restaurar Filtros
                </button>
              </div>
            ) : (
              <div className="space-y-16">
                
                {/* --- 1ª PRATELEIRA: OFERTAS DUAS IRMÃS --- */}
                <div>
                  <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-8 pb-3 border-b border-gray-100 gap-4">
                    <div>
                      <h2 className="text-xl md:text-2xl font-medium tracking-tight text-[#1F1F1F] font-poppins uppercase">
                        OFERTAS DUAS IRMÃS
                      </h2>
                      <div className="h-0.5 w-12 bg-brand mt-1.5 rounded-full"></div>
                    </div>
                    <p className="text-xs text-gray-500 font-sans font-light">
                      Vitrine de promoções especiais da nossa curadoria. {offersProducts.length} itens encontrados.
                    </p>
                  </div>

                  {/* Product Carousel for Shelf 1 (Single Elegant Horizontal Row, Sephora Style) */}
                  <div className="relative group/shelf">
                    {/* Left Scroll Button */}
                    <button
                      onClick={() => scroll(offersRef, 'left')}
                      className="absolute left-2 top-[38%] -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-white/90 hover:bg-white text-[#1F1F1F] hover:text-brand flex items-center justify-center opacity-0 group-hover/shelf:opacity-100 transition-all shadow-md border border-gray-100 cursor-pointer"
                      aria-label="Anterior"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>

                    <div 
                      ref={offersRef}
                      className="flex gap-6 md:gap-8 overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory"
                    >
                    {offersProducts.length === 0 ? (
                      <p className="text-xs text-gray-400 py-4 font-sans font-light">Nenhuma oferta encontrada para a busca.</p>
                    ) : (
                      offersProducts.map((product) => (
                        <motion.div
                          key={`offers-${product.id}`}
                          layout
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.3 }}
                          className="group bg-white rounded-xl border border-gray-100 hover:border-gray-200/80 p-3 h-full flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-pink-100/30 w-[260px] sm:w-[290px] shrink-0 snap-start cursor-pointer"
                          id={`product-card-offers-${product.id}`}
                          onClick={() => window.location.href = `product.html?id=${product.id}`}
                        >
                          <div>
                            {/* Product Image Area */}
                            <div className="relative aspect-square w-full rounded-lg eco-placeholder flex flex-col items-center justify-center p-4 transition-colors group-hover:border-brand/40 overflow-hidden bg-gray-50">
                              
                              {/* Tags over image */}
                              <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
                                {product.isBestSeller && (
                                  <span className="px-2 py-0.5 bg-brand text-white text-[9px] font-bold rounded-sm uppercase tracking-widest font-sans">
                                    Best Seller
                                  </span>
                                )}
                                {product.isNew && (
                                  <span className="px-2 py-0.5 bg-[#1F1F1F] text-white text-[9px] font-bold rounded-sm uppercase tracking-widest font-sans">
                                    Novo
                                  </span>
                                )}
                              </div>

                              {/* Quick View Button Overlay */}
                              <button 
                                onClick={() => window.location.href = `product.html?id=${product.id}`}
                                className="absolute bottom-2 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-white/95 text-xs font-semibold text-[#1F1F1F] rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:text-brand flex items-center gap-1.5 focus:opacity-100"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                Ver Detalhes
                              </button>

                              {product.image ? (
                                <img 
                                  src={product.image} 
                                  alt={product.name} 
                                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                                  referrerPolicy="no-referrer"
                                />
                              ) : (
                                <>
                                  {/* Beautiful inside silhouette */}
                                  <div className="h-14 w-14 rounded-full bg-white text-gray-300 flex items-center justify-center group-hover:text-brand transition-colors duration-300 shadow-xs border border-gray-100">
                                    {renderCategoryIcon(product.category, "w-6 h-6")}
                                  </div>
                                  <div className="text-center mt-3">
                                    <span className="text-[10px] font-mono text-gray-400 block uppercase tracking-wide">
                                      [slot_produto_imagem]
                                    </span>
                                    <span className="text-[9px] text-gray-400 font-sans block mt-0.5 font-light">
                                      {product.volumeOrWeight ? `Dimensão proporcional - ${product.volumeOrWeight}` : 'Proporção 1:1 (450x450px)'}
                                    </span>
                                  </div>
                                </>
                              )}

                              {product.overlayText && (
                                <div className="absolute bottom-0 left-0 right-0 bg-[#BCB0D3] text-[#1F1F1F] py-1.5 px-2 text-center font-bold text-[9px] uppercase tracking-wider z-10 flex items-center justify-center gap-1 border-t border-white/20">
                                  <span>★</span>
                                  <span>{product.overlayText}</span>
                                </div>
                              )}
                            </div>

                            {/* Info layout */}
                            <div className="pt-4 px-2">
                              <span className="text-[10px] font-bold text-brand tracking-widest uppercase block mb-1">
                                {product.category}
                              </span>
                              
                              <h3 className="font-poppins font-medium text-xs md:text-sm text-[#1F1F1F] group-hover:text-brand transition-colors duration-200 line-clamp-2 leading-snug">
                                {product.name}
                              </h3>

                              {/* Star Rating */}
                              <div className="flex items-center gap-1 mt-2 mb-2">
                                <div className="flex items-center text-amber-400">
                                  {[...Array(5)].map((_, i) => (
                                    <Star 
                                      key={i} 
                                      className={`w-3 h-3 fill-current ${
                                        i < product.rating ? 'text-amber-400' : 'text-gray-200'
                                      }`} 
                                    />
                                  ))}
                                </div>
                                <span className="text-[10px] text-gray-400 font-sans font-light">({product.reviewsCount})</span>
                              </div>
                            </div>
                          </div>

                          <div className="pt-2 px-2 mt-auto">
                            {/* Price in Poppins */}
                            <div className="flex items-baseline justify-between gap-1 mb-3">
                              <span className="font-poppins text-sm md:text-base font-bold text-[#1F1F1F]">
                                {product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                              </span>
                              <span className="text-[10px] text-gray-400 font-sans line-through font-light">
                                {(product.price * 1.25).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                              </span>
                            </div>

                            {/* Hover Pill active Button */}
                            <button
                              onClick={(e) => { e.stopPropagation(); addToCart(product, 1); }}
                              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-gray-100 hover:bg-brand text-[#1F1F1F] hover:text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-all duration-300"
                            >
                              <BagIcon className="w-3.5 h-3.5 stroke-[2.5]" />
                              Adicionar à Sacola
                            </button>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </div>
                  
                  {/* Right Scroll Button */}
                  <button
                    onClick={() => scroll(offersRef, 'right')}
                    className="absolute right-2 top-[38%] -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-white/90 hover:bg-white text-[#1F1F1F] hover:text-brand flex items-center justify-center opacity-0 group-hover/shelf:opacity-100 transition-all shadow-md border border-gray-100 cursor-pointer"
                    aria-label="Próximo"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  </div>
                </div>

                {/* --- 2ª PRATELEIRA: MAIS VENDIDOS --- */}
                <div>
                  <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-8 pb-3 border-b border-gray-100 gap-4">
                    <div>
                      <h2 className="text-xl md:text-2xl font-medium tracking-tight text-[#1F1F1F] font-poppins uppercase">
                        MAIS VENDIDOS
                      </h2>
                      <div className="h-0.5 w-12 bg-brand mt-1.5 rounded-full"></div>
                    </div>
                    <p className="text-xs text-gray-500 font-sans font-light">
                      Os cosméticos e itens favoritos mais aclamados de nossa boutique.
                    </p>
                  </div>

                  {/* Product Carousel for Shelf 2 (Single Elegant Horizontal Row, Sephora Style) */}
                  <div className="relative group/shelf">
                    {/* Left Scroll Button */}
                    <button
                      onClick={() => scroll(bestSellersRef, 'left')}
                      className="absolute left-2 top-[38%] -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-white/90 hover:bg-white text-[#1F1F1F] hover:text-brand flex items-center justify-center opacity-0 group-hover/shelf:opacity-100 transition-all shadow-md border border-gray-100 cursor-pointer"
                      aria-label="Anterior"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>

                    <div 
                      ref={bestSellersRef}
                      className="flex gap-6 md:gap-8 overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory"
                    >
                    {bestSellerProducts.length === 0 ? (
                      <p className="text-xs text-gray-400 py-4 font-sans font-light">Nenhum produto favorito encontrado para a busca.</p>
                    ) : (
                      [...bestSellerProducts].reverse().map((product) => (
                        <motion.div
                          key={`bestsellers-${product.id}`}
                          layout
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.3 }}
                          className="group bg-white rounded-xl border border-gray-100 hover:border-gray-200/80 p-3 h-full flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-pink-100/30 w-[260px] sm:w-[290px] shrink-0 snap-start cursor-pointer"
                          id={`product-card-best-${product.id}`}
                          onClick={() => window.location.href = `product.html?id=${product.id}`}
                        >
                          <div>
                            {/* Product Image Area */}
                            <div className="relative aspect-square w-full rounded-lg eco-placeholder flex flex-col items-center justify-center p-4 transition-colors group-hover:border-brand/40 overflow-hidden bg-gray-50">
                              
                              {/* Tags over image */}
                              <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
                                <span className="px-2 py-0.5 bg-brand text-white text-[9px] font-bold rounded-sm uppercase tracking-widest font-sans">
                                  Favorito
                                </span>
                                {product.isNew && (
                                  <span className="px-2 py-0.5 bg-[#1F1F1F] text-white text-[9px] font-bold rounded-sm uppercase tracking-widest font-sans">
                                    Novo
                                  </span>
                                )}
                              </div>

                              {/* Quick View Button Overlay */}
                              <button 
                                onClick={() => window.location.href = `product.html?id=${product.id}`}
                                className="absolute bottom-2 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-white/95 text-xs font-semibold text-[#1F1F1F] rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:text-brand flex items-center gap-1.5 focus:opacity-100"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                Ver Detalhes
                              </button>

                              {product.image ? (
                                <img 
                                  src={product.image} 
                                  alt={product.name} 
                                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                                  referrerPolicy="no-referrer"
                                />
                              ) : (
                                <>
                                  {/* Beautiful inside silhouette */}
                                  <div className="h-14 w-14 rounded-full bg-white text-gray-300 flex items-center justify-center group-hover:text-brand transition-colors duration-300 shadow-xs border border-gray-100">
                                    {renderCategoryIcon(product.category, "w-6 h-6")}
                                  </div>
                                  <div className="text-center mt-3">
                                    <span className="text-[10px] font-mono text-gray-400 block uppercase tracking-wide">
                                      [slot_produto_imagem]
                                    </span>
                                    <span className="text-[9px] text-gray-400 font-sans block mt-0.5 font-light">
                                      {product.volumeOrWeight ? `Dimensão proporcional - ${product.volumeOrWeight}` : 'Proporção 1:1 (450x450px)'}
                                    </span>
                                  </div>
                                </>
                              )}

                              {product.overlayText && (
                                <div className="absolute bottom-0 left-0 right-0 bg-[#BCB0D3] text-[#1F1F1F] py-1.5 px-2 text-center font-bold text-[9px] uppercase tracking-wider z-10 flex items-center justify-center gap-1 border-t border-white/20">
                                  <span>★</span>
                                  <span>{product.overlayText}</span>
                                </div>
                              )}
                            </div>

                            {/* Info layout */}
                            <div className="pt-4 px-2">
                              <span className="text-[10px] font-bold text-brand tracking-widest uppercase block mb-1">
                                {product.category}
                              </span>
                              
                              <h3 className="font-poppins font-medium text-xs md:text-sm text-[#1F1F1F] group-hover:text-brand transition-colors duration-200 line-clamp-2 leading-snug">
                                {product.name}
                              </h3>

                              {/* Star Rating */}
                              <div className="flex items-center gap-1 mt-2 mb-2">
                                <div className="flex items-center text-amber-400">
                                  {[...Array(5)].map((_, i) => (
                                    <Star 
                                      key={i} 
                                      className={`w-3 h-3 fill-current ${
                                        i < product.rating ? 'text-amber-400' : 'text-gray-200'
                                      }`} 
                                    />
                                  ))}
                                </div>
                                <span className="text-[10px] text-gray-400 font-sans font-light">({product.reviewsCount})</span>
                              </div>
                            </div>
                          </div>

                          <div className="pt-2 px-2 mt-auto">
                            {/* Price in Poppins */}
                            <div className="flex items-baseline justify-between gap-1 mb-3">
                              <span className="font-poppins text-sm md:text-base font-bold text-[#1F1F1F]">
                                {product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                              </span>
                              <span className="text-[10px] text-gray-400 font-sans line-through font-light">
                                {(product.price * 1.25).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                              </span>
                            </div>

                            {/* Hover Pill active Button */}
                            <button
                              onClick={(e) => { e.stopPropagation(); addToCart(product, 1); }}
                              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-gray-100 hover:bg-brand text-[#1F1F1F] hover:text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-all duration-300"
                            >
                              <BagIcon className="w-3.5 h-3.5 stroke-[2.5]" />
                              Adicionar à Sacola
                            </button>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </div>

                  {/* Right Scroll Button */}
                  <button
                    onClick={() => scroll(bestSellersRef, 'right')}
                    className="absolute right-2 top-[38%] -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-white/90 hover:bg-white text-[#1F1F1F] hover:text-brand flex items-center justify-center opacity-0 group-hover/shelf:opacity-100 transition-all shadow-md border border-gray-100 cursor-pointer"
                    aria-label="Próximo"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  </div>
                </div>

                {/* --- 3ª PRATELEIRA: MAQUIAGENS MAIS AMADAS --- */}
                {(selectedCategory === 'Todos' || selectedCategory === 'Maquiagem') && (
                  <div>
                    <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-8 pb-3 border-b border-gray-100 gap-4">
                      <div>
                        <h2 className="text-xl md:text-2xl font-medium tracking-tight text-[#1F1F1F] font-poppins uppercase">
                          MAQUIAGENS MAIS AMADAS
                        </h2>
                        <div className="h-0.5 w-12 bg-brand mt-1.5 rounded-full"></div>
                      </div>
                      <p className="text-xs text-gray-500 font-sans font-light">
                        Os itens de maquiagem essenciais para realçar a sua beleza natural.
                      </p>
                    </div>

                    {/* Product Carousel for Shelf 3 (Single Elegant Horizontal Row) */}
                    <div className="relative group/shelf">
                      {/* Left Scroll Button */}
                      <button
                        onClick={() => scroll(makeupRef, 'left')}
                        className="absolute left-2 top-[38%] -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-white/90 hover:bg-white text-[#1F1F1F] hover:text-brand flex items-center justify-center opacity-0 group-hover/shelf:opacity-100 transition-all shadow-md border border-gray-100 cursor-pointer"
                        aria-label="Anterior"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>

                      <div 
                        ref={makeupRef}
                        className="flex gap-6 md:gap-8 overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory"
                      >
                    {makeupProducts.length === 0 ? (
                      <p className="text-xs text-gray-400 py-4 font-sans font-light">Nenhum produto de maquiagem encontrado para a busca.</p>
                    ) : (
                      makeupProducts.map((product) => (
                        <motion.div
                          key={`makeup-${product.id}`}
                          layout
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.3 }}
                          className="group bg-white rounded-xl border border-gray-100 hover:border-gray-200/80 p-3 h-full flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-pink-100/30 w-[260px] sm:w-[290px] shrink-0 snap-start cursor-pointer"
                          id={`product-card-makeup-${product.id}`}
                          onClick={() => window.location.href = `product.html?id=${product.id}`}
                        >
                          <div>
                            {/* Product Image Area */}
                            <div className="relative aspect-square w-full rounded-lg eco-placeholder flex flex-col items-center justify-center p-4 transition-colors group-hover:border-brand/40 overflow-hidden bg-gray-50">
                              
                              {/* Tags over image */}
                              <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
                                <span className="px-2 py-0.5 bg-[#1F1F1F] text-white text-[9px] font-bold rounded-sm uppercase tracking-widest font-sans">
                                  Mais Amada
                                </span>
                              </div>

                              {/* Quick View Button Overlay */}
                              <button 
                                onClick={() => window.location.href = `product.html?id=${product.id}`}
                                className="absolute bottom-2 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-white/95 text-xs font-semibold text-[#1F1F1F] rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:text-brand flex items-center gap-1.5 focus:opacity-100"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                Ver Detalhes
                              </button>

                              {product.image ? (
                                <img 
                                  src={product.image} 
                                  alt={product.name} 
                                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                                  referrerPolicy="no-referrer"
                                />
                              ) : (
                                <>
                                  {/* Beautiful inside silhouette */}
                                  <div className="h-14 w-14 rounded-full bg-white text-gray-300 flex items-center justify-center group-hover:text-brand transition-colors duration-300 shadow-xs border border-gray-100">
                                    {renderCategoryIcon(product.category, "w-6 h-6")}
                                  </div>
                                  <div className="text-center mt-3">
                                    <span className="text-[10px] font-mono text-gray-400 block uppercase tracking-wide">
                                      [slot_produto_imagem]
                                    </span>
                                    <span className="text-[9px] text-gray-400 font-sans block mt-0.5 font-light">
                                      {product.volumeOrWeight ? `Dimensão proporcional - ${product.volumeOrWeight}` : 'Proporção 1:1 (450x450px)'}
                                    </span>
                                  </div>
                                </>
                              )}

                            
                            {product.overlayText && (
                              <div className="absolute bottom-0 left-0 right-0 bg-[#BCB0D3] text-[#1F1F1F] py-1.5 px-2 text-center font-bold text-[9px] uppercase tracking-wider z-10 flex items-center justify-center gap-1 border-t border-white/20">
                                <span>★</span>
                                <span>{product.overlayText}</span>
                              </div>
                            )}
                            </div>

                            {/* Info layout */}
                            <div className="pt-4 px-2">
                              <span className="text-[10px] font-bold text-brand tracking-widest uppercase block mb-1">
                                {product.category}
                              </span>
                              
                              <h3 className="font-poppins font-medium text-xs md:text-sm text-[#1F1F1F] group-hover:text-brand transition-colors duration-200 line-clamp-2 leading-snug">
                                {product.name}
                              </h3>

                              {/* Star Rating */}
                              <div className="flex items-center gap-1 mt-2 mb-2">
                                <div className="flex items-center text-amber-400">
                                  {[...Array(5)].map((_, i) => (
                                    <Star 
                                      key={i} 
                                      className={`w-3 h-3 fill-current ${
                                        i < product.rating ? 'text-amber-400' : 'text-gray-200'
                                      }`} 
                                    />
                                  ))}
                                </div>
                                <span className="text-[10px] text-gray-400 font-sans font-light">({product.reviewsCount})</span>
                              </div>
                            </div>
                          </div>

                          <div className="pt-2 px-2 mt-auto">
                            {/* Price in Poppins */}
                            <div className="flex items-baseline justify-between gap-1 mb-3">
                              <span className="font-poppins text-sm md:text-base font-bold text-[#1F1F1F]">
                                {product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                              </span>
                              <span className="text-[10px] text-gray-400 font-sans line-through font-light">
                                {(product.price * 1.25).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                              </span>
                            </div>

                            {/* Hover Pill active Button */}
                            <button
                              onClick={(e) => { e.stopPropagation(); addToCart(product, 1); }}
                              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-gray-100 hover:bg-brand text-[#1F1F1F] hover:text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-all duration-300"
                            >
                              <BagIcon className="w-3.5 h-3.5 stroke-[2.5]" />
                              Adicionar à Sacola
                            </button>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </div>

                  {/* Right Scroll Button */}
                  <button
                    onClick={() => scroll(makeupRef, 'right')}
                    className="absolute right-2 top-[38%] -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-white/90 hover:bg-white text-[#1F1F1F] hover:text-brand flex items-center justify-center opacity-0 group-hover/shelf:opacity-100 transition-all shadow-md border border-gray-100 cursor-pointer"
                    aria-label="Próximo"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  </div>
                  </div>
                )}

                {/* --- 4ª PRATELEIRA: SKIN CARE - ROTINA DE CUIDADO --- */}
                {(selectedCategory === 'Todos' || selectedCategory === 'Skin Care') && (
                  <div>
                    <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-8 pb-3 border-b border-gray-100 gap-4">
                      <div>
                        <h2 className="text-xl md:text-2xl font-medium tracking-tight text-[#1F1F1F] font-poppins uppercase">
                          SKIN CARE - ROTINA DE CUIDADO
                        </h2>
                        <div className="h-0.5 w-12 bg-brand mt-1.5 rounded-full"></div>
                      </div>
                      <p className="text-xs text-gray-500 font-sans font-light">
                        Passos fundamentais para manter uma pele radiante, saudável e protegida todos os dias.
                      </p>
                    </div>

                    {/* Product Carousel for Shelf 4 (Single Elegant Horizontal Row) */}
                    <div className="relative group/shelf">
                      {/* Left Scroll Button */}
                      <button
                        onClick={() => scroll(skincareRef, 'left')}
                        className="absolute left-2 top-[38%] -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-white/90 hover:bg-white text-[#1F1F1F] hover:text-brand flex items-center justify-center opacity-0 group-hover/shelf:opacity-100 transition-all shadow-md border border-gray-100 cursor-pointer"
                        aria-label="Anterior"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>

                      <div 
                        ref={skincareRef}
                        className="flex gap-6 md:gap-8 overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory"
                      >
                    {skincareProducts.length === 0 ? (
                      <p className="text-xs text-gray-400 py-4 font-sans font-light">Nenhum produto de skin care encontrado para a busca.</p>
                    ) : (
                      skincareProducts.map((product) => (
                        <motion.div
                          key={`skincare-${product.id}`}
                          layout
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.3 }}
                          className="group bg-white rounded-xl border border-gray-100 hover:border-gray-200/80 p-3 h-full flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-pink-100/30 w-[260px] sm:w-[290px] shrink-0 snap-start cursor-pointer"
                          id={`product-card-skincare-${product.id}`}
                          onClick={() => window.location.href = `product.html?id=${product.id}`}
                        >
                          <div>
                            {/* Product Image Area */}
                            <div className="relative aspect-square w-full rounded-lg eco-placeholder flex flex-col items-center justify-center p-4 transition-colors group-hover:border-brand/40 overflow-hidden bg-gray-50">
                              
                              {/* Tags over image */}
                              <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
                                <span className="px-2 py-0.5 bg-brand text-white text-[9px] font-bold rounded-sm uppercase tracking-widest font-sans">
                                  Skin Care
                                </span>
                              </div>

                              {/* Quick View Button Overlay */}
                              <button 
                                onClick={() => window.location.href = `product.html?id=${product.id}`}
                                className="absolute bottom-2 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-white/95 text-xs font-semibold text-[#1F1F1F] rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:text-brand flex items-center gap-1.5 focus:opacity-100"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                Ver Detalhes
                              </button>

                              {product.image ? (
                                <img 
                                  src={product.image} 
                                  alt={product.name} 
                                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                                  referrerPolicy="no-referrer"
                                />
                              ) : (
                                <>
                                  {/* Beautiful inside silhouette */}
                                  <div className="h-14 w-14 rounded-full bg-white text-gray-300 flex items-center justify-center group-hover:text-brand transition-colors duration-300 shadow-xs border border-gray-100">
                                    {renderCategoryIcon(product.category, "w-6 h-6")}
                                  </div>
                                  <div className="text-center mt-3">
                                    <span className="text-[10px] font-mono text-gray-400 block uppercase tracking-wide">
                                      [slot_produto_imagem]
                                    </span>
                                    <span className="text-[9px] text-gray-400 font-sans block mt-0.5 font-light">
                                      {product.volumeOrWeight ? `Dimensão proporcional - ${product.volumeOrWeight}` : 'Proporção 1:1 (450x450px)'}
                                    </span>
                                  </div>
                                </>
                              )}

                            
                            {product.overlayText && (
                              <div className="absolute bottom-0 left-0 right-0 bg-[#BCB0D3] text-[#1F1F1F] py-1.5 px-2 text-center font-bold text-[9px] uppercase tracking-wider z-10 flex items-center justify-center gap-1 border-t border-white/20">
                                <span>★</span>
                                <span>{product.overlayText}</span>
                              </div>
                            )}
                            </div>

                            {/* Info layout */}
                            <div className="pt-4 px-2">
                              <span className="text-[10px] font-bold text-brand tracking-widest uppercase block mb-1">
                                {product.category}
                              </span>
                              
                              <h3 className="font-poppins font-medium text-xs md:text-sm text-[#1F1F1F] group-hover:text-brand transition-colors duration-200 line-clamp-2 leading-snug">
                                {product.name}
                              </h3>

                              {/* Star Rating */}
                              <div className="flex items-center gap-1 mt-2 mb-2">
                                <div className="flex items-center text-amber-400">
                                  {[...Array(5)].map((_, i) => (
                                    <Star 
                                      key={i} 
                                      className={`w-3 h-3 fill-current ${
                                        i < product.rating ? 'text-amber-400' : 'text-gray-200'
                                      }`} 
                                    />
                                  ))}
                                </div>
                                <span className="text-[10px] text-gray-400 font-sans font-light">({product.reviewsCount})</span>
                              </div>
                            </div>
                          </div>

                          <div className="pt-2 px-2 mt-auto">
                            {/* Price in Poppins */}
                            <div className="flex items-baseline justify-between gap-1 mb-3">
                              <span className="font-poppins text-sm md:text-base font-bold text-[#1F1F1F]">
                                {product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                              </span>
                              <span className="text-[10px] text-gray-400 font-sans line-through font-light">
                                {(product.price * 1.25).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                              </span>
                            </div>

                            {/* Hover Pill active Button */}
                            <button
                              onClick={(e) => { e.stopPropagation(); addToCart(product, 1); }}
                              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-gray-100 hover:bg-brand text-[#1F1F1F] hover:text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-all duration-300"
                            >
                              <BagIcon className="w-3.5 h-3.5 stroke-[2.5]" />
                              Adicionar à Sacola
                            </button>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </div>

                  {/* Right Scroll Button */}
                  <button
                    onClick={() => scroll(skincareRef, 'right')}
                    className="absolute right-2 top-[38%] -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-white/90 hover:bg-white text-[#1F1F1F] hover:text-brand flex items-center justify-center opacity-0 group-hover/shelf:opacity-100 transition-all shadow-md border border-gray-100 cursor-pointer"
                    aria-label="Próximo"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  </div>
                  </div>
                )}

                {/* --- 5ª PRATELEIRA: TREINE COM ESTILO - MODA FITNESS --- */}
                {(selectedCategory === 'Todos' || selectedCategory === 'Roupas') && (
                  <div>
                    <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-8 pb-3 border-b border-gray-100 gap-4">
                      <div>
                        <h2 className="text-xl md:text-2xl font-medium tracking-tight text-[#1F1F1F] font-poppins uppercase">
                          Treine com Estilo - Moda Fitness
                        </h2>
                        <div className="h-0.5 w-12 bg-brand mt-1.5 rounded-full"></div>
                      </div>
                      <p className="text-xs text-gray-500 font-sans font-light">
                        Moda esportiva e fitness de alta performance com a elegância que você merece.
                      </p>
                    </div>

                    {/* Product Carousel for Shelf 5 (Single Elegant Horizontal Row) */}
                    <div className="relative group/shelf">
                      {/* Left Scroll Button */}
                      <button
                        onClick={() => scroll(fitnessRef, 'left')}
                        className="absolute left-2 top-[38%] -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-white/90 hover:bg-white text-[#1F1F1F] hover:text-brand flex items-center justify-center opacity-0 group-hover/shelf:opacity-100 transition-all shadow-md border border-gray-100 cursor-pointer"
                        aria-label="Anterior"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>

                      <div 
                        ref={fitnessRef}
                        className="flex gap-6 md:gap-8 overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory"
                      >
                    {fitnessProducts.length === 0 ? (
                      <p className="text-xs text-gray-400 py-4 font-sans font-light">Nenhum produto de moda fitness encontrado para a busca.</p>
                    ) : (
                      fitnessProducts.map((product) => (
                        <motion.div
                          key={`fitness-${product.id}`}
                          layout
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.3 }}
                          className="group bg-white rounded-xl border border-gray-100 hover:border-gray-200/80 p-3 h-full flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-pink-100/30 w-[260px] sm:w-[290px] shrink-0 snap-start cursor-pointer"
                          id={`product-card-fitness-${product.id}`}
                          onClick={() => window.location.href = `product.html?id=${product.id}`}
                        >
                          <div>
                            {/* Product Image Area */}
                            <div className="relative aspect-square w-full rounded-lg eco-placeholder flex flex-col items-center justify-center p-4 transition-colors group-hover:border-brand/40 overflow-hidden bg-gray-50">
                              
                              {/* Tags over image */}
                              <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
                                <span className="px-2 py-0.5 bg-brand text-white text-[9px] font-bold rounded-sm uppercase tracking-widest font-sans">
                                  Fitness
                                </span>
                              </div>

                              {/* Quick View Button Overlay */}
                              <button 
                                onClick={() => window.location.href = `product.html?id=${product.id}`}
                                className="absolute bottom-2 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-white/95 text-xs font-semibold text-[#1F1F1F] rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:text-brand flex items-center gap-1.5 focus:opacity-100"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                Ver Detalhes
                              </button>

                              {product.image ? (
                                <img 
                                  src={product.image} 
                                  alt={product.name} 
                                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                                  referrerPolicy="no-referrer"
                                />
                              ) : (
                                <>
                                  {/* Beautiful inside silhouette */}
                                  <div className="h-14 w-14 rounded-full bg-white text-gray-300 flex items-center justify-center group-hover:text-brand transition-colors duration-300 shadow-xs border border-gray-100">
                                    {renderCategoryIcon(product.category, "w-6 h-6")}
                                  </div>
                                  <div className="text-center mt-3">
                                    <span className="text-[10px] font-mono text-gray-400 block uppercase tracking-wide">
                                      [slot_produto_imagem]
                                    </span>
                                    <span className="text-[9px] text-gray-400 font-sans block mt-0.5 font-light">
                                      {product.volumeOrWeight ? `Dimensão proporcional - ${product.volumeOrWeight}` : 'Proporção 1:1 (450x450px)'}
                                    </span>
                                  </div>
                                </>
                              )}

                            
                            {product.overlayText && (
                              <div className="absolute bottom-0 left-0 right-0 bg-[#BCB0D3] text-[#1F1F1F] py-1.5 px-2 text-center font-bold text-[9px] uppercase tracking-wider z-10 flex items-center justify-center gap-1 border-t border-white/20">
                                <span>★</span>
                                <span>{product.overlayText}</span>
                              </div>
                            )}
                            </div>

                            {/* Info layout */}
                            <div className="pt-4 px-2">
                              <span className="text-[10px] font-bold text-brand tracking-widest uppercase block mb-1">
                                {product.category}
                              </span>
                              
                              <h3 className="font-poppins font-medium text-xs md:text-sm text-[#1F1F1F] group-hover:text-brand transition-colors duration-200 line-clamp-2 leading-snug">
                                {product.name}
                              </h3>

                              {/* Star Rating */}
                              <div className="flex items-center gap-1 mt-2 mb-2">
                                <div className="flex items-center text-amber-400">
                                  {[...Array(5)].map((_, i) => (
                                    <Star 
                                      key={i} 
                                      className={`w-3 h-3 fill-current ${
                                        i < product.rating ? 'text-amber-400' : 'text-gray-200'
                                      }`} 
                                    />
                                  ))}
                                </div>
                                <span className="text-[10px] text-gray-400 font-sans font-light">({product.reviewsCount})</span>
                              </div>
                            </div>
                          </div>

                          <div className="pt-2 px-2 mt-auto">
                            {/* Price in Poppins */}
                            <div className="flex items-baseline justify-between gap-1 mb-3">
                              <span className="font-poppins text-sm md:text-base font-bold text-[#1F1F1F]">
                                {product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                              </span>
                              <span className="text-[10px] text-gray-400 font-sans line-through font-light">
                                {(product.price * 1.25).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                              </span>
                            </div>

                            {/* Hover Pill active Button */}
                            <button
                              onClick={(e) => { e.stopPropagation(); addToCart(product, 1); }}
                              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-gray-100 hover:bg-brand text-[#1F1F1F] hover:text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-all duration-300"
                            >
                              <BagIcon className="w-3.5 h-3.5 stroke-[2.5]" />
                              Adicionar à Sacola
                            </button>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </div>

                  {/* Right Scroll Button */}
                  <button
                    onClick={() => scroll(fitnessRef, 'right')}
                    className="absolute right-2 top-[38%] -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-white/90 hover:bg-white text-[#1F1F1F] hover:text-brand flex items-center justify-center opacity-0 group-hover/shelf:opacity-100 transition-all shadow-md border border-gray-100 cursor-pointer"
                    aria-label="Próximo"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  </div>
                  </div>
                )}

              </div>
            )}

          </div>
        </section>

        {/* --- BANNER DE CUPOM (MEIO DE PÁGINA) --- */}
        <section className="py-12 bg-white" id="cupom-exclusivo">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="relative bg-brand text-white rounded-2xl overflow-hidden shadow-xl p-8 md:p-12 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6 md:gap-12">
              
              {/* Background styling effects (Symmetric & Neat, elegant layout) */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-brand-dark/20 rounded-full blur-3xl -z-0 pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-2xl -z-0 pointer-events-none"></div>

              <div className="relative z-10 max-w-xl">
                <span className="inline-block px-3 py-1 bg-white/20 text-white text-[10px] font-bold tracking-widest uppercase rounded-full mb-3">
                  Promoção de Boas-Vindas
                </span>
                
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight font-poppins leading-tight">
                  Ganhe 10% OFF na sua primeira compra!
                </h2>
                
                <p className="font-sans text-xs md:text-sm text-pink-50/90 mt-2 font-light max-w-md">
                  Para celebrar sua chegada na Duas Irmãs, use nosso cupom especial no checkout da sacola e garanta um desconto especial em qualquer produto da vitine.
                </p>
              </div>

              <div className="relative z-10 flex flex-col sm:flex-row items-center gap-3 bg-white/10 p-3 rounded-xl border border-white/20 backdrop-blur-xs w-full md:w-auto max-w-sm">
                <div className="px-5 py-2.5 bg-white text-brand rounded-lg shadow-sm font-poppins font-bold text-center text-sm tracking-widest uppercase select-all flex items-center gap-2">
                  <span>BENVINDA</span>
                </div>
                
                <button
                  onClick={copyCouponToClipboard}
                  className="w-full sm:w-auto px-5 py-2.5 bg-neutral-900 hover:bg-[#1F1F1F] hover:scale-105 active:scale-95 text-white text-xs font-bold tracking-widest uppercase rounded-lg shadow-md transition-all flex items-center justify-center gap-2 shrink-0 cursor-pointer"
                >
                  {copiedCoupon ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      COPIADO!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      COPIAR
                    </>
                  )}
                </button>
              </div>

            </div>
          </div>
        </section>

        {/* --- DIFERENCIAIS DA LOJA (BARRA DE ÍCONES MULTI-BENEFÍCIOS) --- */}
        <section className="bg-[#F5F5F5] border-y border-gray-100 py-10" id="diferenciais-loja">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-gray-200">
              
              {/* Item 1 */}
              <div className="flex items-center md:justify-center gap-4 py-4 md:py-0 md:px-6">
                <div className="h-11 w-11 rounded-full bg-white text-brand flex items-center justify-center shadow-xs shrink-0 border border-pink-100">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-poppins font-semibold text-[#1F1F1F] text-xs uppercase tracking-wider">
                    Frete Seguro
                  </h4>
                  <p className="font-sans text-xs text-gray-500 mt-0.5 font-light leading-relaxed">
                    Entrega rápida para todo o Brasil com cobertura integral contra extravios.
                  </p>
                </div>
              </div>

              {/* Item 2 */}
              <div className="flex items-center md:justify-center gap-4 py-4 md:py-0 md:px-6">
                <div className="h-11 w-11 rounded-full bg-white text-brand flex items-center justify-center shadow-xs shrink-0 border border-pink-100">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-poppins font-semibold text-[#1F1F1F] text-xs uppercase tracking-wider">
                    Parcelamento Sem Juros
                  </h4>
                  <p className="font-sans text-xs text-gray-500 mt-0.5 font-light leading-relaxed">
                    Parcele suas compras em até 6x sem juros em todos os cartões de crédito ou no Pix.
                  </p>
                </div>
              </div>

              {/* Item 3 */}
              <div className="flex items-center md:justify-center gap-4 py-4 md:py-0 md:px-6">
                <div className="h-11 w-11 rounded-full bg-white text-brand flex items-center justify-center shadow-xs shrink-0 border border-pink-100">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-poppins font-semibold text-[#1F1F1F] text-xs uppercase tracking-wider">
                    100% Originais e Certificados
                  </h4>
                  <p className="font-sans text-xs text-gray-500 mt-0.5 font-light leading-relaxed">
                    Garantia de procedência direta de laboratórios premium e testes dermatológicos.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>
      </main>

      {/* --- RODAPÉ (FOOTER INSTITUCIONAL COMPLETO) --- */}
      <footer className="bg-brand text-white border-t border-brand-dark" id="footer-institucional">
        
        {/* Top Segment: Brand newsletter or info */}
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 border-b border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="max-w-md">
              <div className="bg-white p-2.5 rounded-xl inline-block mb-4 shadow-sm">
                <img 
                  src="https://i.imgur.com/VXe4lV6.png" 
                  alt="Duas Irmãs Logo Rodapé" 
                  className="h-10 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="font-sans text-pink-100 text-sm md:text-base leading-relaxed font-normal">
                Duas Irmãs estabelece uma nova assinatura de alta perfumaria e cosmética boutique com foco em curadoria científica de ativos, sofisticação sensorial e responsabilidade ecológica.
              </p>
            </div>
            
            {/* Newsletter simulated */}
            <div className="w-full md:w-auto max-w-md">
              <h5 className="font-poppins font-bold text-sm md:text-base tracking-widest uppercase text-white mb-2.5">Acompanhe Lançamentos</h5>
              <div className="flex items-stretch gap-2.5">
                <input 
                  type="email" 
                  placeholder="Seu melhor e-mail" 
                  className="w-full text-sm px-4 py-3 rounded-lg bg-white/10 text-white placeholder-pink-200 outline-hidden border border-white/20 focus:border-white focus:bg-white/20 font-sans font-medium transition-all"
                />
                <button 
                  onClick={() => showToast('Inscrição realizada com sucesso! Fique atenta às novidades! ✨')}
                  className="px-6 py-3 bg-white hover:bg-neutral-900 hover:text-white text-brand text-xs md:text-sm font-extrabold tracking-widest uppercase rounded-lg transition-all cursor-pointer shadow-md shadow-black/10 shrink-0"
                >
                  Enviar
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Medium Segment: 3 Symmetrical Law-compliant Columns */}
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          
          {/* Coluna 1: Links Institucionais */}
          <div>
            <h4 className="font-poppins font-extrabold text-sm md:text-base uppercase tracking-widest text-white mb-5 pb-2.5 border-b border-white/20">
              Institucional
            </h4>
            <ul className="space-y-3 font-sans text-sm md:text-base text-pink-100 font-normal pr-4">
              <li>
                <a href="#trocas" onClick={(e) => {e.preventDefault(); showToast('Página de Trocas e Devoluções em construção.', 'info');}} className="hover:text-white hover:underline transition-all duration-250">
                  Trocas e Devoluções
                </a>
              </li>
              <li>
                <a href="#termos" onClick={(e) => {e.preventDefault(); showToast('Página de Termos de Uso em desenvolvimento.', 'info');}} className="hover:text-white hover:underline transition-all duration-250">
                  Termos de Uso
                </a>
              </li>
              <li>
                <a href="#politica" onClick={(e) => {e.preventDefault(); showToast('Política de Privacidade protegida por cookies.', 'info');}} className="hover:text-white hover:underline transition-all duration-250">
                  Políticas de Privacidade
                </a>
              </li>
              <li>
                <a href="#faq" onClick={(e) => {e.preventDefault(); showToast('Perguntas Frequentes estarão disponíveis em breve.', 'info');}} className="hover:text-white hover:underline transition-all duration-250">
                  FAQ - Dúvidas Comuns
                </a>
              </li>
            </ul>
          </div>

          {/* Coluna 2: Formas de Pagamento (Mini elements requested, 100% vector style) */}
          <div>
            <h4 className="font-poppins font-extrabold text-sm md:text-base uppercase tracking-widest text-white mb-5 pb-2.5 border-b border-white/20">
              Meios de Pagamento
            </h4>
            <p className="font-sans text-sm md:text-base text-pink-100 mb-4 font-normal leading-relaxed">
              Aceitamos as seguintes modalidades nacionais de alta segurança:
            </p>
            <div className="flex flex-wrap gap-2.5">
              {['Visa', 'Mastercard', 'Elo', 'Pix', 'Hipercard', 'Boleto Bancário'].map((card) => (
                <span 
                  key={card}
                  className="px-3.5 py-2 bg-white/10 hover:bg-white hover:text-brand text-xs font-bold text-white rounded border border-white/10 font-sans cursor-default transition-all duration-200"
                >
                  {card}
                </span>
              ))}
            </div>

            <div className="mt-5 flex items-center gap-2 text-xs md:text-sm text-pink-200 font-sans font-medium">
              <Lock className="w-4 h-4 text-emerald-400 stroke-[2.5]" />
              <span>Ambiente de Pagamento 100% Criptografado SSL</span>
            </div>
          </div>

          {/* Coluna 3: Suporte & Atendimento */}
          <div>
            <h4 className="font-poppins font-extrabold text-sm md:text-base uppercase tracking-widest text-white mb-5 pb-2.5 border-b border-white/20">
              Fale Conosco
            </h4>
            <ul className="space-y-4 font-sans text-sm md:text-base text-pink-100 font-normal pr-4">
              <li className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shrink-0"></span>
                <span><span className="font-extrabold text-white uppercase tracking-wider text-xs md:text-sm mr-1">WhatsApp:</span> (11) 99999-8888</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-white shrink-0"></span>
                <span><span className="font-extrabold text-white uppercase tracking-wider text-xs md:text-sm mr-1">Email:</span> boutique@duasirmas.com.br</span>
              </li>
              <li className="leading-relaxed">
                <span className="font-extrabold text-white uppercase tracking-wider text-xs md:text-sm mr-1">Atendimento:</span> Segunda a Sexta, das 09h às 18h.
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Segment: Law & CNPJ requirement */}
        <div className="bg-brand-dark py-8 px-4 border-t border-white/5 text-center font-sans">
          <div className="max-w-7xl mx-auto flex flex-col items-center justify-center gap-2 text-xs md:text-sm text-pink-100">
            <p className="font-bold text-white font-sans tracking-wide">
              CNPJ: 00.000.000/0000-00 | Razão Social: Duas Irmãs Cosméticos Ltda. | Endereço Físico Exemplo, Nº 100 - Centro
            </p>
            <p className="text-xs text-pink-200 mt-1">
              Todos os direitos reservados. &copy; 2026 Duas Irmãs Boutique de Beleza e Cosmética Ltda.
            </p>
          </div>
        </div>

      </footer>

      {/* --- CART DRAWER / SIDEBAR DIRECT SAC (CRO) --- */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop opacity layer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 z-50 bg-black backdrop-blur-xs"
            />

            {/* Actual drawer box */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 z-50 h-full w-full sm:max-w-md bg-white shadow-2xl flex flex-col justify-between"
            >
              {/* Drawer Header */}
              <div className="p-5 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-[#1F1F1F]" />
                  <h3 className="font-poppins font-bold text-sm uppercase tracking-wider text-[#1F1F1F]">
                    Minha Sacola ({itemsQuantityCount})
                  </h3>
                </div>
                
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="h-8 w-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-500 hover:text-brand transition-colors"
                  aria-label="Fechar sacola"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Body - Items collection or simulated complete order */}
              <div className="flex-1 overflow-y-auto p-5 scrollbar-thin">
                {isOrderCompleted ? (
                  <div className="text-center py-12 flex flex-col items-center justify-center">
                    <div className="h-14 w-14 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mb-4">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h4 className="font-poppins font-bold text-[#1F1F1F] text-base mb-1">
                      Pedido Recebido!
                    </h4>
                    <p className="text-xs text-gray-500 max-w-xs leading-relaxed mb-4">
                      Seu pedido de cosméticos Duas Irmãs foi simulado com absoluto sucesso! Esta vitrine virtual está integrada com o Elementor.
                    </p>
                    <div className="p-4 bg-emerald-50 rounded-lg text-[11px] text-emerald-800 text-left w-full space-y-1">
                      <span className="font-bold uppercase block tracking-wider">Dados Simulados:</span>
                      <p>• Numero de Itens: {itemsQuantityCount}</p>
                      <p>• Valor Pago: {total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
                      <p>• Cupom Ativo: {couponApplied ? 'BENVINDA (10% OFF)' : 'Nenhum'}</p>
                    </div>
                  </div>
                ) : cart.length === 0 ? (
                  <div className="text-center py-16 flex flex-col items-center justify-center h-full">
                    <ShoppingBag className="w-12 h-12 text-gray-300 stroke-[1.25] mb-3" />
                    <p className="text-sm font-semibold text-[#1F1F1F]">Sua sacola está vazia.</p>
                    <p className="text-xs text-gray-400 mt-1 max-w-[200px] leading-relaxed mx-auto">
                      Navegue pela boutique e adicione os cosméticos ideais na sua cesta de compras!
                    </p>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="mt-6 px-5 py-2.5 bg-[#1F1F1F] hover:bg-brand text-white text-xs font-bold tracking-widest uppercase rounded-lg transition-colors"
                    >
                      Continuar Comprando
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div 
                        key={item.product.id}
                        className="flex gap-4 p-3 bg-gray-50/50 rounded-xl border border-gray-100 hover:border-gray-200/60 transition-colors"
                      >
                        {/* Box placeholder 1:1 ratio for drawer preview */}
                        <div className="h-16 w-16 rounded-lg eco-placeholder shrink-0 flex items-center justify-center p-2 text-gray-400 bg-white">
                          {renderCategoryIcon(item.product.category, "w-4 h-4 text-gray-400")}
                        </div>

                        {/* Text and interaction details */}
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between gap-1">
                              <h4 className="text-xs font-bold text-gray-800 line-clamp-1">
                                {item.product.name}
                              </h4>
                              <button
                                onClick={() => removeFromCart(item.product.id, item.product.name)}
                                className="text-gray-400 hover:text-rose-500 p-0.5"
                                aria-label="Remover"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <span className="text-[9px] font-bold text-brand uppercase tracking-wider">
                              {item.product.category}
                            </span>
                          </div>

                          <div className="flex items-center justify-between mt-2">
                            {/* Quantity buttons */}
                            <div className="flex items-center border border-gray-200 bg-white rounded-md shrink-0">
                              <button
                                onClick={() => updateCartQuantity(item.product.id, -1)}
                                className="h-6 w-6 flex items-center justify-center text-gray-500 hover:text-brand"
                                aria-label="Menos um"
                              >
                                <Minus className="w-2.5 h-2.5" />
                              </button>
                              <span className="px-2 text-[11px] font-bold text-gray-800 font-poppins">{item.quantity}</span>
                              <button
                                onClick={() => updateCartQuantity(item.product.id, 1)}
                                className="h-6 w-6 flex items-center justify-center text-gray-500 hover:text-brand"
                                aria-label="Mais um"
                              >
                                <Plus className="w-2.5 h-2.5" />
                              </button>
                            </div>

                            {/* Price */}
                            <span className="font-poppins text-xs font-bold text-[#1F1F1F]">
                              {(item.product.price * item.quantity).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                            </span>
                          </div>
                        </div>

                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Drawer Footer and price summary */}
              {!isOrderCompleted && cart.length > 0 && (
                <div className="p-5 border-t border-gray-100 bg-white shadow-lg space-y-4">
                  {/* Coupon Application Container */}
                  <div className="border bg-gray-50/70 rounded-xl p-3">
                    {couponApplied ? (
                      <div className="flex items-center justify-between text-xs text-brand bg-brand/5 border border-brand/10 p-2.5 rounded-lg font-medium">
                        <span className="flex items-center gap-1.5 font-sans">
                          <Tag className="w-3.5 h-3.5" /> Cupom <strong>BENVINDA</strong> (10% OFF)
                        </span>
                        <div className="flex items-center gap-1">
                          <span className="text-[10px] text-brand uppercase font-bold">Ativo</span>
                          <button 
                            onClick={() => { setCouponApplied(false); showToast('Cupom removido.', 'info'); }}
                            className="p-1 text-gray-400 hover:text-brand"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={handleApplyCoupon} className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Código de Cupom (ex: BENVINDA)"
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                          className="flex-1 text-xs px-3 py-2 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-brand/40 uppercase tracking-widest font-sans"
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 bg-[#1F1F1F] hover:bg-brand text-white text-[11px] font-bold tracking-widest uppercase rounded-lg transition-colors cursor-pointer"
                        >
                          Aplicar
                        </button>
                      </form>
                    )}
                    
                    {!couponApplied && (
                      <button
                        type="button"
                        onClick={() => { setCouponCode('BENVINDA'); setCouponApplied(true); showToast('Cupom BENVINDA aplicado com sucesso!', 'success'); }}
                        className="text-[10px] text-brand-dark hover:underline font-semibold tracking-wide uppercase mt-2 block text-left"
                      >
                        ⚡ Dica: Clique para aplicar o cupom "BENVINDA" (10% OFF)
                      </button>
                    )}
                  </div>

                  {/* Pricing lines */}
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between text-gray-500 font-sans">
                      <span>Subtotal</span>
                      <span className="font-poppins">{subtotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                    </div>

                    {couponApplied && (
                      <div className="flex justify-between text-brand font-medium">
                        <span>Desconto (10%)</span>
                        <span className="font-poppins">- {discountValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                      </div>
                    )}

                    <div className="flex justify-between text-gray-500 font-sans pb-1">
                      <span>Entrega / Frete</span>
                      <span className="text-emerald-500 font-bold uppercase tracking-wider">Gratuito</span>
                    </div>

                    <div className="flex justify-between text-sm font-bold text-[#1F1F1F] font-poppins pt-2 border-t border-gray-100">
                      <span className="uppercase text-xs tracking-wider">Total Estipulado</span>
                      <span className="text-base text-brand">
                        {total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                      </span>
                    </div>
                  </div>

                  {/* Call To Action - Purchase active buttons */}
                  <button
                    onClick={handleCompleteOrder}
                    className="w-full py-4 px-4 bg-brand hover:bg-brand-dark text-white rounded-xl text-xs font-bold tracking-widest uppercase shadow-lg shadow-brand/10 hover:shadow-brand/20 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Finalizar Compra Virtual</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* --- PRODUCT QUICK VIEW DETAIL MODAL --- */}
      <AnimatePresence>
        {selectedProduct && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 z-50 bg-black backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-3xl bg-white rounded-2xl shadow-2xl p-6 md:p-8 flex flex-col md:flex-row gap-8 max-h-[92vh] overflow-y-auto"
            >
              {/* Product Close Button */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 h-8 w-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-[#1F1F1F] z-10"
                aria-label="Fechar detalhes"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Column: Image placeholder in 1:1 and tags */}
              <div className="w-full md:w-1/2 flex flex-col items-center justify-start gap-4">
                <div className="aspect-square w-full rounded-xl flex items-center justify-center p-4 text-center text-gray-400 bg-gray-50/50 relative border border-gray-100/70 overflow-hidden">
                  {activeModalImage ? (
                    <img
                      src={activeModalImage}
                      alt={selectedProduct.name}
                      className="w-full h-full object-contain rounded-xl select-none transition-all duration-300"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="flex flex-col items-center">
                      <div className="h-14 w-14 rounded-full bg-white text-gray-300 flex items-center justify-center mb-2 shadow-xs border border-gray-100">
                        {renderCategoryIcon(selectedProduct.category, "w-6 h-6")}
                      </div>
                      <span className="text-[10px] font-mono text-gray-400 block uppercase tracking-wide">
                        {selectedProduct.category.toLowerCase()}_det_pic
                      </span>
                    </div>
                  )}

                  {selectedProduct.isBestSeller && (
                    <span className="absolute top-2 left-2 px-2.5 py-0.5 bg-brand text-white text-[9px] font-bold rounded-sm uppercase tracking-widest font-sans z-10">
                      Best Seller
                    </span>
                  )}
                </div>

                {/* Additional Images / Thumbnails */}
                {selectedProduct.additionalImages && selectedProduct.additionalImages.length > 0 && (
                  <div className="flex gap-2.5 justify-start w-full overflow-x-auto pb-1">
                    <button
                      onClick={() => setActiveModalImage(selectedProduct.image || null)}
                      className={`h-14 w-14 rounded-lg overflow-hidden border p-1 bg-white shrink-0 transition-all ${
                        activeModalImage === selectedProduct.image 
                          ? 'border-brand ring-2 ring-brand/10' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <img 
                        src={selectedProduct.image} 
                        alt="Miniatura 1" 
                        className="h-full w-full object-contain"
                        referrerPolicy="no-referrer"
                      />
                    </button>
                    {selectedProduct.additionalImages.map((imgUrl, i) => (
                      <button
                        key={`thumb-${i}`}
                        onClick={() => setActiveModalImage(imgUrl)}
                        className={`h-14 w-14 rounded-lg overflow-hidden border p-1 bg-white shrink-0 transition-all ${
                          activeModalImage === imgUrl 
                            ? 'border-brand ring-2 ring-brand/10' 
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <img 
                          src={imgUrl} 
                          alt={`Miniatura ${i + 2}`} 
                          className="h-full w-full object-contain"
                          referrerPolicy="no-referrer"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Column: Descriptions and Pricing */}
              <div className="w-full md:w-1/2 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-brand tracking-widest uppercase block mb-1">
                    {selectedProduct.category}
                  </span>
                  
                  <h3 className="font-poppins font-semibold text-xl md:text-2xl text-[#1F1F1F] leading-snug">
                    {selectedProduct.name}
                  </h3>

                  {/* Rating inline */}
                  <div className="flex items-center gap-1.5 mt-2 mb-4">
                    <div className="flex items-center text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className="w-3.5 h-3.5 fill-current text-amber-400" 
                        />
                      ))}
                    </div>
                    <span className="text-xs text-gray-400">({selectedProduct.reviewsCount} avaliações positivas)</span>
                  </div>

                  <p className="text-xs text-gray-600 leading-relaxed font-sans mt-2 font-normal pb-4 border-b border-gray-100">
                    {selectedProduct.fullDescription}
                  </p>

                  {/* Steps section for Timewise kit or advanced products */}
                  {selectedProduct.steps && selectedProduct.steps.length > 0 && (
                    <div className="mt-4 space-y-3 pb-4 border-b border-gray-100">
                      <h4 className="text-xs font-bold text-[#1F1F1F] font-poppins uppercase tracking-wider">Passos do Peeling de Cristal:</h4>
                      <div className="space-y-2">
                        {selectedProduct.steps.map((step, idx) => (
                          <div key={idx} className="bg-gray-50/70 p-2.5 rounded-lg border border-gray-100/50">
                            <span className="text-[10px] font-black text-brand uppercase tracking-wider block mb-0.5">{step.title}</span>
                            <p className="text-[11px] text-gray-600 leading-relaxed font-sans">{step.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Benefits bullets list */}
                  {selectedProduct.benefits && selectedProduct.benefits.length > 0 && (
                    <div className="mt-4 space-y-2 pb-4 border-b border-gray-100">
                      <h4 className="text-xs font-bold text-[#1F1F1F] font-poppins uppercase tracking-wider">Principais Benefícios:</h4>
                      <ul className="space-y-1.5 pl-1.5 text-xs text-gray-600 font-sans">
                        {selectedProduct.benefits.map((benefit, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="h-4 w-4 bg-brand/10 text-brand rounded-full flex items-center justify-center shrink-0 mt-0.5">
                              <Check className="w-2.5 h-2.5 stroke-[3]" />
                            </span>
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* How to use guidelines */}
                  {selectedProduct.howToUse && (
                    <div className="mt-4 space-y-1.5 pb-4 border-b border-gray-100">
                      <h4 className="text-xs font-bold text-[#1F1F1F] font-poppins uppercase tracking-wider">Modo de Usar:</h4>
                      <p className="text-[11px] text-gray-600 leading-relaxed font-sans bg-gray-50/50 p-2.5 rounded-lg border border-gray-100/50">
                        {selectedProduct.howToUse}
                      </p>
                    </div>
                  )}

                  <div className="mt-4 space-y-2 text-xs">
                    {selectedProduct.volumeOrWeight && (
                      <div className="flex justify-between text-gray-500 font-sans">
                        <span>Apresentação / Peso</span>
                        <span className="font-semibold text-gray-800">{selectedProduct.volumeOrWeight}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-gray-500 font-sans">
                      <span>Disponibilidade de Estoque</span>
                      <span className="text-emerald-500 font-bold uppercase tracking-wider font-sans">Pronta Entrega</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-100">
                  <div className="flex items-baseline justify-between gap-1 mb-4 flex-wrap">
                    <div className="flex items-baseline gap-2">
                      <span className="font-poppins text-xl md:text-2xl font-black text-[#1F1F1F]">
                        {selectedProduct.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                      </span>
                      {selectedProduct.listPrice && (
                        <span className="text-xs md:text-sm text-gray-400 font-sans line-through font-light">
                          {selectedProduct.listPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                        </span>
                      )}
                      {selectedProduct.listPrice && (
                        <span className="px-2 py-0.5 bg-brand text-white text-[9px] font-bold rounded-sm uppercase tracking-wider font-sans">
                          20% OFF
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-gray-400 font-sans font-light">
                      Ou até 2x de {(selectedProduct.price / 2).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })} sem juros
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      addToCart(selectedProduct, 1);
                      setSelectedProduct(null);
                      setIsCartOpen(true);
                    }}
                    className="w-full py-3.5 px-4 bg-brand hover:bg-brand-dark text-white rounded-xl text-xs font-bold tracking-widest uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-lg shadow-brand/10 transition-smooth"
                  >
                    <BagIcon className="w-4 h-4" />
                    Adicionar à Sacola
                  </button>
                </div>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* --- MINHA CONTA MODAL SIMULADA --- */}
      <AnimatePresence>
        {userAccountOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setUserAccountOpen(false)}
              className="fixed inset-0 z-50 bg-black backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-sm bg-white rounded-2xl shadow-2xl p-6"
            >
              <button
                onClick={() => setUserAccountOpen(false)}
                className="absolute top-4 right-4 h-8 w-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-400"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center py-4">
                <div className="h-12 w-12 rounded-full bg-pink-100/60 text-brand flex items-center justify-center mx-auto mb-3">
                  <User className="w-6 h-6" />
                </div>
                
                <h3 className="font-poppins font-bold text-sm uppercase tracking-wide text-[#1F1F1F]">
                  Atendimento & Cliente
                </h3>
                
                <p className="font-sans text-xs text-gray-500 mt-2 max-w-xs leading-relaxed">
                  Bem-vindo à área do cliente Duas Irmãs. Atualmente esta vitrina de alta conversão está pronta para ser importada e configurada sob o domínio final.
                </p>

                <div className="mt-6 space-y-2 text-left">
                  <button 
                    onClick={() => { setUserAccountOpen(false); showToast('Área de login sob SSL integrada à sua plataforma principal', 'info'); }}
                    className="w-full py-2 px-4 border border-gray-200 text-xs text-gray-700 font-semibold rounded-lg hover:border-brand/40 hover:text-brand transition-all block text-center"
                  >
                    Acessar Meus Pedidos
                  </button>
                  <button 
                    onClick={() => { setUserAccountOpen(false); showToast('Crie uma conta para acumular pontos de bônus cosmético!', 'info'); }}
                    className="w-full py-2 px-4 bg-[#1F1F1F] hover:bg-brand text-xs text-white font-bold rounded-lg transition-all block text-center"
                  >
                    Criar Nova Conta / Cadastrar
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
