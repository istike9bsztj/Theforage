import React from 'react';
import { Search, ShoppingCart, Cpu, Monitor, Zap, Cable, Shield, ShieldAlert } from 'lucide-react';
import { Category } from '../types';

interface NavbarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  activeCategory: Category | 'Összes';
  setActiveCategory: (category: Category | 'Összes') => void;
  isAdminMode: boolean;
  setIsAdminMode: (val: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  searchQuery,
  setSearchQuery,
  cartCount,
  onOpenCart,
  activeCategory,
  setActiveCategory,
  isAdminMode,
  setIsAdminMode
}) => {
  const categories: { name: Category | 'Összes'; icon: any }[] = [
    { name: 'Összes', icon: Zap },
    { name: 'PC Alkatrészek', icon: Cpu },
    { name: 'Épített PC-k', icon: Monitor },
    { name: 'Perifériák', icon: Monitor },
    { name: 'Kábelek', icon: Cable }
  ];

  return (
    <nav className="sticky top-0 z-50 glass border-b border-white/10 px-4 py-3">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveCategory('Összes')}>
          <div className="w-10 h-10 bg-brand-primary rounded-lg flex items-center justify-center">
            <Zap className="text-black fill-current" />
          </div>
          <span className="text-xl font-bold tracking-tighter uppercase italic">TechForge</span>
        </div>

        {/* Search */}
        <div className="flex-1 relative w-full md:w-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 w-4 h-4" />
          <input
            type="text"
            placeholder="Keresés termékek, márkák között..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:border-brand-primary/50 transition-colors text-sm"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsAdminMode(!isAdminMode)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all border ${
              isAdminMode 
                ? 'bg-brand-primary/10 border-brand-primary text-brand-primary' 
                : 'bg-white/5 border-white/10 text-white/40 hover:text-white'
            }`}
          >
            {isAdminMode ? <Shield className="w-3 h-3" /> : <ShieldAlert className="w-3 h-3" />}
            Admin
          </button>
          
          <button 
            onClick={onOpenCart}
            className="relative p-2 hover:bg-white/5 rounded-full transition-colors"
          >
            <ShoppingCart className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-primary text-black text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="max-w-7xl mx-auto mt-4 flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat.name}
            onClick={() => setActiveCategory(cat.name)}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
              activeCategory === cat.name
                ? 'bg-brand-primary text-black'
                : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
            }`}
          >
            <cat.icon className="w-3.5 h-3.5" />
            {cat.name}
          </button>
        ))}
      </div>
    </nav>
  );
};
