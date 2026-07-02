import React, { useState, useEffect, useMemo } from 'react';

// --- ICONS (Lucide/Custom SVGs to match design) ---
const Heart = ({size=24, className="", fill="none"}) => <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>;
const Search = ({size=24, className=""}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>;
const ShoppingBag = ({size=24, className=""}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>;
const Menu = ({size=24, className=""}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>;
const X = ({size=24, className=""}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>;
const ChevronRight = ({size=24, className=""}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="9 18 15 12 9 6"></polyline></svg>;
const ChevronDown = ({size=24, className=""}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="6 9 12 15 18 9"></polyline></svg>;
const Plus = ({size=24, className=""}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>;
const Trash2 = ({size=24, className=""}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>;

// Feature Icons
const Diamond = ({size=24, className=""}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M6 3h12l4 6-10 13L2 9Z"></path><path d="M11 3 8 9l4 13 4-13-3-6"></path><path d="M2 9h20"></path></svg>;
const Award = ({size=24, className=""}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>;
const ShieldCheck = ({size=24, className=""}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>;
const RefreshCw = ({size=24, className=""}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>;
const LayoutGrid = ({size=24, className=""}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="7" height="7" x="3" y="3" rx="1"></rect><rect width="7" height="7" x="14" y="3" rx="1"></rect><rect width="7" height="7" x="14" y="14" rx="1"></rect><rect width="7" height="7" x="3" y="14" rx="1"></rect></svg>;

// Stats Icons
const Users = ({size=24, className=""}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>;
const Package = ({size=24, className=""}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m7.5 4.27 9 5.15"></path><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"></path><path d="m3.3 7 8.7 5 8.7-5"></path><path d="M12 22V12"></path></svg>;
const Star = ({size=24, className="", fill="none"}) => <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>;
const Clock = ({size=24, className=""}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>;

// Social Icons
const Instagram = ({size=24, className=""}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>;
const Facebook = ({size=24, className=""}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>;
const Phone = ({size=24, className=""}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>;
const Mail = ({size=24, className=""}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>;
const MapPin = ({size=24, className=""}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>;

const LogoDivider = () => (
  <div className="flex items-center justify-center gap-2 mb-6">
    <div className="h-[1px] w-12 bg-pink-200"></div>
    <div className="text-[#F25C78]">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"/></svg>
    </div>
    <div className="h-[1px] w-12 bg-pink-200"></div>
  </div>
);

const INITIAL_PRODUCTS = [
  { id: 1, name: "Traditional Kundan Jhumka", price: 599, category: "Earrings", isNew: true, image: "/images/kundan_jhumka_1780422022685.png", section: "new" },
  { id: 2, name: "Golden Pearl Bangles Set", price: 499, category: "Bangles", isNew: true, image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800", section: "new" },
  { id: 3, name: "Rose Gold Necklace Set", price: 899, category: "Necklaces", isNew: true, image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800", section: "new" },
  { id: 4, name: "Premium Makeup Kit", price: 1299, category: "Makeup", isNew: true, image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&q=80&w=800", section: "new" },
  { id: 5, name: "Meenakari Earrings", price: 899, category: "Earrings", isNew: false, image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=800", section: "trending" },
  { id: 6, name: "Stone Studded Bangles", price: 549, category: "Bangles", isNew: false, image: "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&q=80&w=800", section: "trending" },
  { id: 7, name: "Bridal Choker Set", price: 1599, category: "Necklaces", isNew: false, image: "/images/bridal_choker_1780422076699.png", section: "trending" },
  { id: 8, name: "Matte Lipstick Set", price: 799, category: "Makeup", isNew: false, image: "https://images.unsplash.com/photo-1585232004423-244e0e6904e3?auto=format&fit=crop&q=80&w=800", section: "trending" }
];

const INITIAL_CATEGORIES = [
  { name: "Earrings", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=300" },
  { name: "Bangles", image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=300" },
  { name: "Necklaces", image: "/images/kundan_jhumka_1780422022685.png" },
  { name: "Makeup", image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&q=80&w=300" },
  { name: "Bindi", image: "/images/bindi_1780422037833.png" },
  { name: "Hair Accessories", image: "/images/hair_accessories_1780422052023.png" },
  { name: "Bridal Collection", image: "/images/bridal_choker_1780422076699.png" },
];

function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      if (typeof window === "undefined") return initialValue;
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      if (typeof window !== "undefined") {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.warn(error);
    }
  };
  return [storedValue, setValue];
}

const Button = ({ children, onClick, className = '', ...props }) => (
  <button type="button" 
    onClick={onClick} 
    className={`bg-[#F25C78] text-white hover:bg-[#d84d65] transition-colors rounded-md px-6 py-2.5 text-sm font-medium ${className}`}
    {...props}
  >
    {children}
  </button>
);

const Navbar = ({ navigate, activeTab, cartCount, searchQuery, setSearchQuery, categories }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);

  // Hidden admin navigation logic in case they want to log out or if they are admin
  // The admin dashboard will have its own layout, but if we need a link, it's kept private

  return (
    <>
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Logo */}
            <div className="flex-shrink-0 flex flex-col items-center cursor-pointer" onClick={() => navigate('home')}>
              <div className="flex items-center">
                <span className="font-serif text-3xl text-[#F25C78] font-bold italic mr-1">Riya Shringar</span>
                <span className="text-[#F25C78]"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"/></svg></span>
              </div>
              <span className="text-[9px] tracking-[0.3em] text-gray-500 font-bold -mt-1 ml-1 uppercase">Store</span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              {['Home', 'Shop'].map((tab) => (
                <button type="button"
                  key={tab}
                  onClick={() => navigate(tab.toLowerCase())}
                  className={`text-sm font-medium pb-1 border-b-2 transition-colors ${activeTab === tab.toLowerCase() ? 'border-[#F25C78] text-[#F25C78]' : 'border-transparent text-gray-700 hover:text-[#F25C78]'}`}
                >
                  {tab}
                </button>
              ))}
              <div className="relative" onMouseEnter={() => setIsCategoryOpen(true)} onMouseLeave={() => setIsCategoryOpen(false)}>
                <button type="button" onClick={() => navigate('categories')} className={`flex items-center gap-1 text-sm font-medium pb-1 border-b-2 transition-colors ${activeTab === 'categories' ? 'border-[#F25C78] text-[#F25C78]' : 'border-transparent text-gray-700 hover:text-[#F25C78]'}`}>
                  Categories
                </button>
                {isCategoryOpen && (
                  <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-100 shadow-lg rounded-md py-2 z-50">
                    {categories.map((cat, i) => (
                      <button type="button" 
                        key={cat?.name || i}
                        onClick={() => {
                          setSearchQuery(cat.name);
                          navigate('shop');
                          setIsCategoryOpen(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-pink-50 hover:text-[#F25C78]"
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button type="button" onClick={() => { setSearchQuery('new'); navigate('shop'); }} className="text-sm font-medium text-gray-700 hover:text-[#F25C78] pb-1 border-b-2 border-transparent">New Arrivals</button>
            </div>

            {/* Icons */}
            <div className="flex items-center gap-4 lg:gap-5 text-gray-600">
              <div className="hidden sm:flex items-center border border-gray-200 rounded-full px-3 py-1.5 bg-gray-50 focus-within:ring-1 focus-within:ring-[#F25C78] focus-within:border-[#F25C78] transition-all">
                <Search size={16} className="text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search..." 
                  className="bg-transparent border-none outline-none text-sm ml-2 w-28 lg:w-40 focus:w-48 transition-all"
                  value={searchQuery || ''}
                  onChange={(e) => {
                     setSearchQuery(e.target.value);
                     if (e.target.value !== '' && activeTab !== 'shop') navigate('shop');
                  }}
                />
              </div>
              <button type="button" onClick={() => navigate('favorites')} className={`hover:text-[#F25C78] transition-colors hidden sm:block ${activeTab === 'favorites' ? 'text-[#F25C78]' : ''}`}><Heart size={20} /></button>
              <button type="button" className="hover:text-[#F25C78] transition-colors relative">
                <ShoppingBag size={20} />
                <span className="absolute -top-1.5 -right-1.5 bg-[#FFD5E1] text-[#D8365D] text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">0</span>
              </button>
              <button type="button" className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 pt-2 pb-4 gap-1">
             {['Home', 'Shop', 'Favorites'].map((tab) => (
                <button type="button"
                  key={tab}
                  onClick={() => { navigate(tab.toLowerCase()); setIsMobileMenuOpen(false); }}
                  className={`block w-full text-left px-3 py-2 text-base font-medium rounded-md transition-colors ${activeTab === tab.toLowerCase() ? 'bg-pink-50 text-[#F25C78]' : 'text-gray-700 hover:text-[#F25C78] hover:bg-gray-50'}`}
                >
                  {tab}
                </button>
              ))}
          </div>
        )}
      </nav>
    </>
  );
};

const ProductCard = ({ product, isLiked, toggleLike }) => (
  <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 group relative flex flex-col h-full">
    <div className="relative rounded-lg overflow-hidden bg-gray-50 aspect-[4/3] mb-3 shrink-0">
      <img src={product.image} alt={product.name} className="size-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
      <button type="button" 
        onClick={(e) => { e.stopPropagation(); toggleLike(product.id); }}
        className="absolute top-2 right-2 p-1.5 rounded-full bg-white shadow-sm text-gray-400 hover:text-[#F25C78] transition-colors z-10"
      >
        <Heart size={16} fill={isLiked ? '#F25C78' : 'none'} className={isLiked ? 'text-[#F25C78]' : ''} />
      </button>
    </div>
    <div className="flex justify-between items-start gap-2 flex-grow">
      <div className="flex flex-col justify-between h-full">
        <h3 className="text-sm font-medium text-gray-800 line-clamp-2 leading-snug">{product.name}</h3>
        <p className="font-bold text-gray-900 mt-2">₹{product.price}</p>
      </div>
      {product.isNew && (
        <span className="bg-[#FFD5E1] text-[#D8365D] text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shrink-0 mt-0.5">New</span>
      )}
    </div>
  </div>
);

const CategoriesView = ({ navigate, categories, setSearchQuery }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-serif text-center text-gray-900 mb-1">All Categories</h2>
      <LogoDivider />
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 mt-10">
        {categories.map((cat, i) => (
          <div key={cat?.name || i} className="flex flex-col items-center gap-4 cursor-pointer group" onClick={() => { setSearchQuery(cat.name); navigate('shop'); }}>
            <div className="size-32 md:w-40 md:h-40 rounded-full bg-[#FAF2F4] p-1.5 shadow-sm group-hover:shadow-lg transition-all duration-300 transform group-hover:-translate-y-1">
              <div className="size-full rounded-full overflow-hidden border-2 border-white">
                <img src={cat.image} alt={cat.name} className="size-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
            </div>
            <span className="text-sm md:text-base font-semibold text-gray-800 text-center group-hover:text-[#F25C78] transition-colors">{cat.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const HomeView = ({ navigate, products, likes, toggleLike, setSearchQuery, categories }) => {
  const newArrivals = products.filter(p => p.section === 'new');
  const trending = products.filter(p => p.section === 'trending');

  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="bg-[#FAF2F4] rounded-3xl mx-4 sm:mx-6 lg:mx-8 mt-4 overflow-hidden flex flex-col md:flex-row relative">
        <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center z-10">
          <p className="text-gray-600 font-medium mb-2 text-sm sm:text-base">Enhance Your Beauty with</p>
          <h1 className="text-5xl md:text-7xl font-serif text-gray-900 mb-1">Exquisite</h1>
          <h1 className="text-5xl md:text-7xl font-serif text-[#F25C78] mb-6">Riya Shringar</h1>
          <p className="text-gray-600 mb-8 max-w-sm text-sm sm:text-base">Discover our stunning collection of jewelry, accessories, makeup and more.</p>
          <Button onClick={() => navigate('shop')} className="w-fit flex items-center gap-2 px-8 py-3 rounded-lg shadow-sm">
            Shop Now <ChevronRight size={16} />
          </Button>
        </div>
        <div className="w-full md:w-1/2 h-[300px] md:h-auto relative">
          <img 
            src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=1200" 
            alt="Hero Jewelry" 
            className="absolute inset-0 size-full object-cover object-center mix-blend-multiply" 
          />
           <div className="absolute inset-0 bg-gradient-to-r from-[#FAF2F4] to-transparent md:w-1/3"></div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 divide-x divide-gray-100">
          {[
            { icon: Diamond, title: "Premium Quality", sub: "Finest craftsmanship" },
            { icon: Award, title: "Unique Designs", sub: "Trendy & Traditional" },
            { icon: ShieldCheck, title: "Secure Packaging", sub: "Safe & Beautiful" },
            { icon: RefreshCw, title: "Easy Returns", sub: "Hassle-free returns" }
          ].map((f, i) => (
            <div key={f.title} className={`flex flex-col items-center text-center px-4 ${i === 0 ? 'pl-0' : ''}`}>
              <div className="text-[#F25C78] mb-3"><f.icon size={28} /></div>
              <h4 className="font-bold text-gray-900 text-sm">{f.title}</h4>
              <p className="text-xs text-gray-500 mt-1">{f.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Shop by Categories */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-serif text-center text-gray-900 mb-1">Shop by Categories</h2>
          <LogoDivider />
          
          <div className="flex overflow-x-auto gap-6 pb-4 hide-scrollbar justify-start md:justify-center">
            {categories.map((cat, i) => (
              <div key={cat?.name || i} className="flex flex-col items-center gap-3 cursor-pointer group min-w-[100px]" onClick={() => { setSearchQuery(cat.name); navigate('shop'); }}>
                <div className="size-24 rounded-full bg-[#FAF2F4] p-1 shadow-sm group-hover:shadow-md transition-shadow">
                  <div className="size-full rounded-full overflow-hidden border-2 border-white">
                    <img src={cat.image} alt={cat.name} className="size-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                </div>
                <span className="text-xs font-medium text-gray-800 text-center">{cat.name}</span>
              </div>
            ))}
            <div className="flex flex-col items-center gap-3 cursor-pointer group min-w-[100px]" onClick={() => { setSearchQuery(''); navigate('shop'); }}>
              <div className="size-24 rounded-full bg-[#FFD5E1] flex items-center justify-center text-[#D8365D] shadow-sm group-hover:shadow-md transition-shadow">
                <LayoutGrid size={32} />
              </div>
              <span className="text-xs font-medium text-gray-800 text-center">View All</span>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals & Trending */}
      <section className="py-12 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-16">
            <div className="flex justify-between items-end mb-1">
              <h2 className="text-3xl font-serif text-gray-900">New Arrivals</h2>
              <button type="button" onClick={() => navigate('shop')} className="text-xs font-semibold text-[#F25C78] border border-[#F25C78] px-4 py-1.5 rounded-full hover:bg-[#F25C78] hover:text-white transition-colors">View All</button>
            </div>
            <div className="mb-6 flex items-center gap-2">
              <div className="h-[1px] w-8 bg-pink-200"></div>
              <div className="text-[#F25C78]"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"/></svg></div>
              <div className="h-[1px] w-8 bg-pink-200"></div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 items-stretch">
              {newArrivals.map(p => <ProductCard key={p.id} product={p} isLiked={likes.includes(p.id)} toggleLike={toggleLike} />)}
              {newArrivals.length === 0 && <p className="text-gray-500 col-span-4 text-center py-8">No products in this section yet.</p>}
            </div>
          </div>

          <div>
            <div className="flex justify-between items-end mb-1">
              <h2 className="text-3xl font-serif text-gray-900">Trending Now</h2>
            </div>
            <div className="mb-6 flex items-center gap-2">
              <div className="h-[1px] w-8 bg-pink-200"></div>
              <div className="text-[#F25C78]"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"/></svg></div>
              <div className="h-[1px] w-8 bg-pink-200"></div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 items-stretch">
              {trending.map(p => <ProductCard key={p.id} product={p} isLiked={likes.includes(p.id)} toggleLike={toggleLike} />)}
              {trending.length === 0 && <p className="text-gray-500 col-span-4 text-center py-8">No products in this section yet.</p>}
            </div>
          </div>

        </div>
      </section>

      {/* Bridal Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-[#FAF2F4] rounded-2xl overflow-hidden flex flex-col md:flex-row relative shadow-sm">
           <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
            <p className="text-gray-600 font-medium mb-1 text-sm">Discover Our</p>
            <h2 className="text-4xl font-serif text-gray-900 mb-3">Bridal Collection</h2>
            <p className="text-gray-500 text-sm mb-6 max-w-sm">For your special moments and forever memories.</p>
            <Button onClick={() => navigate('shop')} className="w-fit text-sm">Explore Collection</Button>
          </div>
          <div className="w-full md:w-1/2 h-[250px] md:h-auto">
            <img src="/images/bridal_banner_1780422091120.png" alt="Bridal Collection" className="size-full object-cover object-top" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-[#FAF2F4] border-y border-pink-100 py-10 mt-8">
        <div className="max-w-5xl mx-auto px-4 flex justify-between items-center text-center flex-wrap gap-y-8">
          {[
            { icon: Users, stat: "500+", label: "Happy Customers" },
            { icon: Package, stat: "1000+", label: "Products" },
            { icon: Star, stat: "4.8★", label: "Customer Rating", iconFill: "#F25C78" },
            { icon: Clock, stat: "24/7", label: "Support" }
          ].map((s, i) => (
            <div key={s.label} className="flex flex-col items-center w-1/2 md:w-1/4">
              <div className="text-[#F25C78] mb-2"><s.icon size={28} fill={s.iconFill || "none"} /></div>
              <h3 className="text-2xl font-serif font-bold text-gray-900">{s.stat}</h3>
              <p className="text-xs text-gray-500 uppercase tracking-wide mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Instagram Section */}
      <section className="py-16 bg-white text-center">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-serif text-gray-900">Follow Us on Instagram</h2>
          <p className="text-[#F25C78] text-sm mb-8">@riyashringar.store</p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=400",
              "https://images.unsplash.com/photo-1599643478524-fb66f7ca065b?auto=format&fit=crop&q=80&w=400",
              "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=400",
              "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&q=80&w=400"
            ].map((img, i) => (
              <div key={img || i} className="aspect-square rounded-xl overflow-hidden bg-gray-100 relative group cursor-pointer">
                <img src={img} alt={`Instagram ${i}`} className="size-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gray-950 bg-opacity-0 group-hover:bg-opacity-30 transition-all flex items-center justify-center">
                  <Instagram className="text-white opacity-0 group-hover:opacity-100 transition-opacity" size={32} />
                </div>
              </div>
            ))}
          </div>
          <Button className="mx-auto flex items-center gap-2">Follow Us <ChevronRight size={16} /></Button>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="bg-gradient-to-r from-[#F25C78] to-[#FF90A8] rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between relative overflow-hidden text-white shadow-md">
          <div className="relative z-10 w-full md:w-1/2 mb-6 md:mb-0">
            <h2 className="text-3xl font-serif mb-2">Stay Updated With Our Latest Collections</h2>
            <p className="text-pink-100 text-sm mb-6">Subscribe to get special offers and new arrival alerts!</p>
            <div className="flex w-full max-w-md">
              <input aria-label="Email address" type="email" placeholder="Enter your email" className="px-4 py-3 rounded-l-md w-full text-gray-900 focus:outline-none text-sm" />
              <button type="button" className="bg-[#D8365D] hover:bg-[#b02748] transition-colors px-6 py-3 rounded-r-md text-sm font-bold whitespace-nowrap">Subscribe</button>
            </div>
          </div>
          <div className="w-full md:w-1/2 flex justify-end relative z-10 hidden md:block">
            <img src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=500" alt="Newsletter Decor" className="w-64 h-auto rounded-lg shadow-lg rotate-12 transform origin-bottom-right opacity-90 border-4 border-white" />
          </div>
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 size-64 bg-white opacity-10 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 size-48 bg-gray-950 opacity-10 rounded-full translate-y-1/3 -translate-x-1/4 blur-2xl"></div>
        </div>
      </section>
    </div>
  );
};


const SimpleShopView = ({ products, likes, toggleLike, searchQuery }) => {
  const filteredProducts = products.filter(p => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    if (query === 'new') return p.isNew || p.section === 'new';
    return p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query);
  });
  
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-serif text-center text-gray-900 mb-1">
        {searchQuery ? (searchQuery === 'new' ? 'New Arrivals' : `Search Results for "${searchQuery}"`) : "All Products"}
      </h2>
      <LogoDivider />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8 items-stretch">
        {filteredProducts.map(p => <ProductCard key={p.id} product={p} isLiked={likes.includes(p.id)} toggleLike={toggleLike} />)}
      </div>
      {filteredProducts.length === 0 && <p className="text-center text-gray-500 mt-12">No products found matching your search.</p>}
    </div>
  );
};

const FavoritesView = ({ products, likes, toggleLike }) => {
  const favs = products.filter(p => likes.includes(p.id));
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 min-h-[50vh]">
      <h2 className="text-3xl font-serif text-center text-gray-900 mb-1">Your Favorites</h2>
      <LogoDivider />
      {favs.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8 items-stretch">
          {favs.map(p => <ProductCard key={p.id} product={p} isLiked={true} toggleLike={toggleLike} />)}
        </div>
      ) : (
        <div className="text-center text-gray-500 mt-12 flex flex-col items-center">
          <Heart size={64} className="text-gray-200 mb-4" />
          <p>No favorites yet.</p>
        </div>
      )}
    </div>
  );
};

// ADMIN LOGIN COMPONENT
const AdminLogin = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === 'riyarekha123') {
      onLogin();
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-gray-50 py-12 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
        <div className="flex flex-col items-center mb-8">
          <div className="text-[#F25C78] mb-4">
             <ShieldCheck size={48} />
          </div>
          <h2 className="text-3xl font-serif text-center text-gray-900">Admin Login</h2>
          <p className="text-gray-500 text-sm mt-1">Secure dashboard access</p>
        </div>

        <form onSubmit={handleLogin} className="gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
            <input 
              type="text" 
              required 
              value={username} 
              onChange={e => setUsername(e.target.value)} 
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#F25C78] focus:border-[#F25C78] focus:outline-none transition-colors" 
              placeholder="Enter username"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input 
              type="password" 
              required 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#F25C78] focus:border-[#F25C78] focus:outline-none transition-colors" 
              placeholder="Enter password"
            />
          </div>
          
          {error && (
            <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100 text-center">
              {error}
            </div>
          )}
          
          <Button type="submit" className="w-full py-3 rounded-xl text-base shadow-sm hover:shadow-md">
            Secure Login
          </Button>
        </form>
      </div>
    </div>
  );
};


// ADMIN DASHBOARD COMPONENT (Includes Sidebar layout)
const AdminDashboard = ({ products, setProducts, categories, setCategories, onLogout }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [newProduct, setNewProduct] = useState({
    name: '', price: '', category: 'Necklaces', image: '', description: '', section: 'trending'
  });
  const [message, setMessage] = useState('');

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price || !newProduct.image) {
      setMessage('Please fill required fields.');
      return;
    }

    const productToAdd = {
      ...newProduct,
      id: Date.now(),
      price: Number(newProduct.price),
      isNew: newProduct.section === 'new'
    };

    setProducts([productToAdd, ...products]);
    setNewProduct({ name: '', price: '', category: 'Necklaces', image: '', description: '', section: 'trending' });
    setMessage('Product added successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const categoriesCount = new Set(products.map(p => p.category)).size;

  return (
    <div className="flex flex-col md:flex-row min-h-[70vh] bg-gray-50 border-t border-gray-100">
      
      {/* Sidebar Navigation */}
      <div className="w-full md:w-64 bg-white border-r border-gray-100 p-6 flex flex-col shrink-0">
        <h2 className="font-bold text-xl mb-8 font-serif text-gray-900 hidden md:block">Admin Area</h2>
        
        <nav className="flex-1 flex flex-row md:flex-col gap-2 md:gap-0 md:gap-2 mb-6 md:mb-0 overflow-x-auto">
          <button type="button" 
            onClick={() => setActiveTab('overview')} 
            className={`whitespace-nowrap text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === 'overview' ? 'bg-[#FFD5E1] text-[#D8365D]' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            Dashboard Overview
          </button>
          <button type="button" 
            onClick={() => setActiveTab('upload')} 
            className={`whitespace-nowrap text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === 'upload' ? 'bg-[#FFD5E1] text-[#D8365D]' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            Upload Product
          </button>
          <button type="button" 
            onClick={() => setActiveTab('trending')} 
            className={`whitespace-nowrap text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === 'trending' ? 'bg-[#FFD5E1] text-[#D8365D]' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            Trending Items
          </button>
          <button type="button" 
            onClick={() => setActiveTab('categories')} 
            className={`whitespace-nowrap text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === 'categories' ? 'bg-[#FFD5E1] text-[#D8365D]' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            Categories
          </button>
        </nav>
        
        <div className="md:mt-auto pt-4 border-t border-gray-100">
          <button type="button" onClick={onLogout} className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors">
            Log Out
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-6 md:p-10">
        
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6">Inventory Overview</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm mb-1 font-medium">Total Products</p>
                  <p className="text-4xl font-bold text-gray-900">{products.length}</p>
                </div>
                <div className="size-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-500">
                   <Package size={24} />
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm mb-1 font-medium">Active Categories</p>
                  <p className="text-4xl font-bold text-gray-900">{categoriesCount}</p>
                </div>
                <div className="size-12 bg-purple-50 rounded-full flex items-center justify-center text-purple-500">
                   <LayoutGrid size={24} />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
                <h4 className="font-bold text-gray-900">Product List</h4>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left whitespace-nowrap">
                  <thead className="text-gray-500 border-b border-gray-100 uppercase text-xs tracking-wider bg-white">
                    <tr>
                      <th className="px-6 py-4 font-medium">Image & Name</th>
                      <th className="px-6 py-4 font-medium">Category</th>
                      <th className="px-6 py-4 font-medium">Price</th>
                      <th className="px-6 py-4 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 bg-white">
                    {products.map(p => (
                      <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-3">
                           <div className="flex items-center gap-3">
                             <img src={p.image} alt={p.name} className="size-10 rounded-lg object-cover bg-gray-100" />
                             <span className="font-medium text-gray-900">{p.name}</span>
                           </div>
                        </td>
                        <td className="px-6 py-3 text-gray-600">{p.category}</td>
                        <td className="px-6 py-3 font-semibold text-gray-900">₹{p.price}</td>
                        <td className="px-6 py-3 text-right">
                          <button type="button" onClick={() => handleDelete(p.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                            <Trash2 size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {products.length === 0 && (
                      <tr>
                        <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                          No products found. Switch to the "Upload Product" tab to add some!
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* UPLOAD TAB */}
        {activeTab === 'upload' && (
          <div className="max-w-2xl mx-auto">
             <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6">Upload New Product</h3>
             
             <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <form onSubmit={handleAddProduct} className="gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Product Name <span className="text-red-500">*</span></label>
                    <input required type="text" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#F25C78] focus:border-[#F25C78] focus:outline-none transition-colors" placeholder="e.g. Traditional Kundan Jhumka" />
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Price (₹) <span className="text-red-500">*</span></label>
                      <input required type="number" min="0" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#F25C78] focus:border-[#F25C78] focus:outline-none transition-colors" placeholder="e.g. 599" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                      <select required value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#F25C78] focus:border-[#F25C78] focus:outline-none transition-colors">
                        {categories.map(c => (
                          <option key={c.name} value={c.name}>{c.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Home Page Section Placement</label>
                    <select value={newProduct.section} onChange={e => setNewProduct({...newProduct, section: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#F25C78] focus:border-[#F25C78] focus:outline-none bg-white transition-colors">
                      <option value="trending">Show in "Trending Now"</option>
                      <option value="new">Show in "New Arrivals"</option>
                      <option value="none">Don't show on Homepage (Shop Only)</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Product Image URL <span className="text-red-500">*</span></label>
                    <input required type="url" placeholder="https://..." value={newProduct.image} onChange={e => setNewProduct({...newProduct, image: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#F25C78] focus:border-[#F25C78] focus:outline-none transition-colors" />
                    <p className="text-xs text-gray-500 mt-2">Paste a valid URL for the product image (e.g. from Unsplash or your image host).</p>
                  </div>
                  
                  {message && <div className="text-green-600 text-sm font-medium p-4 bg-green-50 rounded-xl border border-green-100 flex items-center gap-2"><ShieldCheck size={16}/> {message}</div>}
                  
                  <div className="pt-2">
                    <Button type="submit" className="w-full py-3 rounded-xl text-base shadow-sm hover:shadow-md flex items-center justify-center gap-2">
                      <Plus size={20} /> Add Product to Store
                    </Button>
                  </div>
                </form>
             </div>
          </div>
        )}

        {/* TRENDING TAB */}
        {activeTab === 'trending' && (
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6">Trending Items</h3>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-sm text-gray-500">
                    <th className="p-4 font-medium">Product</th>
                    <th className="p-4 font-medium hidden sm:table-cell">Category</th>
                    <th className="p-4 font-medium">Price</th>
                    <th className="p-4 font-medium text-right">Remove from Trending</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {products.filter(p => p.section === 'trending').map(product => (
                    <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img src={product.image} alt={product.name} className="size-10 rounded-lg object-cover bg-gray-100 shrink-0"/>
                          <span className="font-medium text-gray-900 line-clamp-1">{product.name}</span>
                        </div>
                      </td>
                      <td className="p-4 text-gray-500 hidden sm:table-cell">{product.category}</td>
                      <td className="p-4 text-gray-900 font-medium">₹{product.price}</td>
                      <td className="p-4 text-right">
                        <button type="button" onClick={() => setProducts(products.map(p => p.id === product.id ? {...p, section: 'none'} : p))} className="text-red-500 p-2 hover:bg-red-50 rounded-lg transition-colors">
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {products.filter(p => p.section === 'trending').length === 0 && (
                    <tr>
                      <td colSpan="4" className="p-8 text-center text-gray-500">No trending products. Upload products and set placement to 'Trending' to see them here.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* CATEGORIES TAB */}
        {activeTab === 'categories' && (
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6">Manage Categories</h3>
            
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
              <h4 className="font-bold text-gray-900 mb-4">Add New Category</h4>
              <form onSubmit={(e) => {
                e.preventDefault();
                const form = e.target;
                const name = form.name.value;
                const image = form.image.value;
                if(name && image) {
                   setCategories([...categories, { name, image }]);
                   form.reset();
                }
              }} className="flex flex-col sm:flex-row gap-4">
                <input required name="name" type="text" placeholder="Category Name" className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#F25C78] focus:border-[#F25C78] focus:outline-none" />
                <input required name="image" type="url" placeholder="Category Image URL" className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#F25C78] focus:border-[#F25C78] focus:outline-none" />
                <Button type="submit" className="py-3 px-6 rounded-xl flex items-center justify-center gap-2 shrink-0">
                  <Plus size={20} /> Add
                </Button>
              </form>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-sm text-gray-500">
                    <th className="p-4 font-medium">Category</th>
                    <th className="p-4 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {categories.map((cat, idx) => (
                    <tr key={cat?.name || idx} className="hover:bg-gray-50 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img src={cat.image} alt={cat.name} className="size-10 rounded-full object-cover bg-gray-100 shrink-0"/>
                          <span className="font-medium text-gray-900">{cat.name}</span>
                        </div>
                      </td>
                      <td className="p-4 text-right">
                        <button type="button" onClick={() => {
                          if (window.confirm("Delete this category?")) {
                            setCategories(categories.filter((_, i) => i !== idx));
                          }
                        }} className="text-red-500 p-2 hover:bg-red-50 rounded-lg transition-colors">
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};


const AdminContainer = ({ products, setProducts, categories, setCategories }) => {
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useLocalStorage('shringar_admin_auth', false);

  if (!isAdminAuthenticated) {
    return <AdminLogin onLogin={() => setIsAdminAuthenticated(true)} />;
  }

  return (
    <AdminDashboard 
      products={products} 
      setProducts={setProducts} 
      categories={categories}
      setCategories={setCategories}
      onLogout={() => setIsAdminAuthenticated(false)} 
    />
  );
};


const Footer = () => (
  <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        <div className="col-span-1 md:col-span-1">
          <div className="flex flex-col items-start mb-4">
            <div className="flex items-center">
              <span className="font-serif text-3xl text-[#F25C78] font-bold italic mr-1">Riya Shringar</span>
              <span className="text-[#F25C78]"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"/></svg></span>
            </div>
            <span className="text-[9px] tracking-[0.3em] text-gray-500 font-bold -mt-1 ml-1 uppercase">Store</span>
          </div>
          <p className="text-gray-500 text-xs leading-relaxed mb-6">
            Your one-stop destination for all things beautiful. Enhance your beauty with our exquisite collection.
          </p>
          <div className="flex gap-4 text-gray-400">
            <Instagram size={18} className="hover:text-[#F25C78] cursor-pointer" />
            <Facebook size={18} className="hover:text-[#F25C78] cursor-pointer" />
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="hover:text-[#F25C78] cursor-pointer"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
          </div>
        </div>

        <div>
          <h4 className="font-bold text-gray-900 mb-4 text-sm">Quick Links</h4>
          <ul className="gap-2 text-xs text-gray-500">
            <li className="hover:text-[#F25C78] cursor-pointer">Home</li>
            <li className="hover:text-[#F25C78] cursor-pointer">Shop</li>
            <li className="hover:text-[#F25C78] cursor-pointer">Categories</li>
            <li className="hover:text-[#F25C78] cursor-pointer">About Us</li>
            <li className="hover:text-[#F25C78] cursor-pointer">Contact</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-gray-900 mb-4 text-sm">Customer Care</h4>
          <ul className="gap-2 text-xs text-gray-500">
            <li className="hover:text-[#F25C78] cursor-pointer">Shipping Policy</li>
            <li className="hover:text-[#F25C78] cursor-pointer">Return Policy</li>
            <li className="hover:text-[#F25C78] cursor-pointer">Privacy Policy</li>
            <li className="hover:text-[#F25C78] cursor-pointer">Terms & Conditions</li>
            <li className="hover:text-[#F25C78] cursor-pointer">FAQ</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-gray-900 mb-4 text-sm">Contact Us</h4>
          <ul className="gap-3 text-xs text-gray-500">
            <li className="flex items-center gap-2"><Phone size={14} className="text-[#F25C78]"/> +91 98765 43210</li>
            <li className="flex items-center gap-2"><Mail size={14} className="text-[#F25C78]"/> hello@riyashringarstore.com</li>
            <li className="flex items-start gap-2"><MapPin size={14} className="text-[#F25C78] shrink-0"/> Jaipur, Rajasthan, India</li>
          </ul>
        </div>
      </div>
      
      <div className="border-t border-gray-100 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-400">
        <p>© 2024 Riya Shringar Store. All Rights Reserved.</p>
        <p className="flex items-center gap-1">Made with <Heart size={10} fill="#F25C78" className="text-[#F25C78]"/> for beauty lovers</p>
      </div>
    </div>

    {/* Floating WhatsApp Button */}
    <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="fixed bottom-6 right-6 bg-[#25D366] text-white p-3 rounded-full shadow-lg hover:scale-110 transition-transform z-50 flex items-center justify-center">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round"><path d="M17.498 14.382c-.301-.15-1.767-.867-2.04-.966-.273-.101-.473-.15-.673.15-.197.295-.771.964-.944 1.162-.175.195-.349.21-.646.068-.3-.15-1.26-.464-2.403-1.485-.888-.795-1.484-1.77-1.66-2.07-.174-.3-.019-.465.13-.615.136-.135.301-.345.451-.523.146-.181.194-.301.297-.496.098-.205.048-.39-.025-.54-.075-.15-.673-1.62-.922-2.206-.24-.584-.487-.51-.672-.51-.172-.015-.371-.015-.571-.015-.2 0-.523.074-.797.359-.273.3-1.045 1.02-1.045 2.475s1.07 2.865 1.219 3.075c.149.195 2.105 3.195 5.1 4.485.714.3 1.27.48 1.704.629.714.227 1.365.195 1.88.121.574-.091 1.767-.721 2.016-1.426.255-.705.255-1.29.18-1.425-.074-.135-.27-.21-.57-.36zM12.002 22h-.006c-1.654 0-3.272-.435-4.71-1.265l-.337-.195-3.516.915.93-3.42-.21-.33a9.92 9.92 0 0 1-1.521-5.325C2.632 6.84 8.214 1.275 15.08 1.275c3.315 0 6.435 1.305 8.79 3.66a12.44 12.44 0 0 1 3.63 8.76c-.015 6.84-5.596 12.405-12.47 12.405zM12 3.275c-5.745 0-10.425 4.68-10.425 10.425 0 1.83.48 3.615 1.38 5.175l.135.225-.555 2.055 2.115-.555.225.135c1.485.885 3.18 1.35 4.965 1.35h.005c5.745 0 10.425-4.68 10.425-10.425C22.425 7.955 17.745 3.275 12 3.275z"></path></svg>
    </a>
  </footer>
);


export default function App() {
  const [products, setProducts] = useLocalStorage('shringar_products_v3', INITIAL_PRODUCTS);
  const [categories, setCategories] = useLocalStorage('shringar_categories_v3', INITIAL_CATEGORIES);
  const [likes, setLikes] = useLocalStorage('shringar_likes_v3', []);
  const [currentRoute, setCurrentRoute] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');

  const navigate = React.useCallback((route) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.location.hash = route === 'home' ? '' : route;
    setCurrentRoute(route);
  }, []);


  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (['home', 'shop', 'categories', 'favorites', 'admin'].includes(hash)) {
        setCurrentRoute(hash);
      } else {
        setCurrentRoute('home');
      }
    };
    
    // Run on initial load
    handleHashChange();
    
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);


  const toggleLike = (productId) => {
    setLikes(prev => prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]);
  };

  return (
    <div className="min-h-screen font-sans selection:bg-[#FFD5E1] selection:text-[#D8365D] bg-white text-gray-800">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,600;1,700&family=Inter:wght@300;400;500;600;700&display=swap');
        body { font-family: 'Inter', sans-serif; }
        .font-serif { font-family: 'Playfair Display', serif; }
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      <Navbar navigate={navigate} activeTab={currentRoute} cartCount={0} searchQuery={searchQuery} setSearchQuery={setSearchQuery} categories={categories} />
      
      <main className="min-h-[70vh]">
        {currentRoute === 'home' && <HomeView navigate={navigate} products={products} likes={likes} toggleLike={toggleLike} setSearchQuery={setSearchQuery} categories={categories} />}
        {currentRoute === 'categories' && <CategoriesView navigate={navigate} categories={categories} setSearchQuery={setSearchQuery} />}
        {currentRoute === 'shop' && <SimpleShopView products={products} likes={likes} toggleLike={toggleLike} searchQuery={searchQuery} />}
        {currentRoute === 'favorites' && <FavoritesView products={products} likes={likes} toggleLike={toggleLike} />}
        {currentRoute === 'admin' && <AdminContainer products={products} setProducts={setProducts} categories={categories} setCategories={setCategories} />}
      </main>

      <Footer />
    </div>
  );
}