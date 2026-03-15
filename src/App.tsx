import { useState, useMemo, useEffect } from 'react';
import { products } from './data';
import { Category, Product, CartItem } from './types';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { Filters } from './components/Filters';
import { CartDrawer } from './components/CartDrawer';
import { EditProductModal } from './components/EditProductModal';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, AlertCircle, Shield, Zap } from 'lucide-react';

export default function App() {
  const [productList, setProductList] = useState<Product[]>(() => {
    const saved = localStorage.getItem('techforge_products');
    return saved ? JSON.parse(saved) : products;
  });

  useEffect(() => {
    localStorage.setItem('techforge_products', JSON.stringify(productList));
  }, [productList]);

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<Category | 'Összes'>('Összes');
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(2000000);
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'newest'>('newest');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const filteredProducts = useMemo(() => {
    return productList
      .filter((p) => {
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             p.subCategory.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = activeCategory === 'Összes' || p.category === activeCategory;
        const matchesPrice = p.price >= minPrice && p.price <= maxPrice;
        return matchesSearch && matchesCategory && matchesPrice;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        return 0;
      });
  }, [productList, searchQuery, activeCategory, minPrice, maxPrice, sortBy]);

  const handleUpdateProduct = (updatedProduct: Product) => {
    setProductList(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
    setEditingProduct(null);
  };

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        isAdminMode={isAdminMode}
        setIsAdminMode={setIsAdminMode}
      />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <aside className="hidden lg:block">
            <Filters
              minPrice={minPrice}
              maxPrice={maxPrice}
              setMinPrice={setMinPrice}
              setMaxPrice={setMaxPrice}
              sortBy={sortBy}
              setSortBy={setSortBy}
            />
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-3 space-y-8">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-black uppercase italic tracking-tighter">
                {activeCategory} <span className="text-brand-primary">/ {filteredProducts.length} termék</span>
              </h1>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onAddToCart={addToCart}
                      isAdminMode={isAdminMode}
                      onEdit={setEditingProduct}
                    />
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-24 text-white/20 space-y-4 glass rounded-3xl"
              >
                <AlertCircle className="w-16 h-16 opacity-20" />
                <p className="text-xl font-bold uppercase tracking-widest">Nincs találat</p>
                <button 
                  onClick={() => {
                    setSearchQuery('');
                    setMinPrice(0);
                    setMaxPrice(2000000);
                    setActiveCategory('Összes');
                  }}
                  className="text-brand-primary hover:underline font-bold uppercase text-sm"
                >
                  Összes szűrő törlése
                </button>
              </motion.div>
            )}
          </div>
        </div>

        {/* Why Buy From Us Section */}
        <section className="mt-24 py-16 border-t border-white/10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black uppercase italic tracking-tighter mb-4">
              Miért érdemes <span className="text-brand-primary">nálunk vásárolni?</span>
            </h2>
            <p className="text-white/40 max-w-2xl mx-auto uppercase text-xs tracking-[0.2em] font-bold">
              A TechForge nem csak egy webshop, hanem a szakértelem és a minőség garanciája.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Szakértői Összeszerelés',
                desc: 'Minden épített gépünket profi technikusok rakják össze és tesztelik 24 órán át.',
                icon: Zap
              },
              {
                title: 'Prémium Garancia',
                desc: '3 év teljes körű garanciát vállalunk minden nálunk vásárolt alkatrészre és PC-re.',
                icon: Shield
              },
              {
                title: 'Villámgyors Szállítás',
                desc: 'Raktáron lévő termékeinket 24 órán belül útnak indítjuk, biztonságos csomagolásban.',
                icon: ShoppingBag
              }
            ].map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass p-8 rounded-3xl neo-border text-center space-y-4"
              >
                <div className="w-16 h-16 bg-brand-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <benefit.icon className="w-8 h-8 text-brand-primary" />
                </div>
                <h3 className="text-lg font-bold uppercase italic tracking-tight">{benefit.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-12 px-4 mt-12 bg-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-primary rounded flex items-center justify-center">
                <ShoppingBag className="text-black w-4 h-4" />
              </div>
              <span className="text-lg font-bold tracking-tighter uppercase italic">TechForge</span>
            </div>
            <p className="text-sm text-white/40 leading-relaxed">
              A legjobb PC alkatrészek és épített számítógépek lelőhelye. Minőség, szakértelem, TechForge.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold uppercase text-xs tracking-widest mb-6">Kategóriák</h4>
            <ul className="space-y-3 text-sm text-white/40">
              <li className="hover:text-brand-primary cursor-pointer transition-colors">PC Alkatrészek</li>
              <li className="hover:text-brand-primary cursor-pointer transition-colors">Gamer PC-k</li>
              <li className="hover:text-brand-primary cursor-pointer transition-colors">Irodai PC-k</li>
              <li className="hover:text-brand-primary cursor-pointer transition-colors">Perifériák</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase text-xs tracking-widest mb-6">Segítség</h4>
            <ul className="space-y-3 text-sm text-white/40">
              <li className="hover:text-brand-primary cursor-pointer transition-colors">Szállítási információk</li>
              <li className="hover:text-brand-primary cursor-pointer transition-colors">Garancia</li>
              <li className="hover:text-brand-primary cursor-pointer transition-colors">Kapcsolat</li>
              <li className="hover:text-brand-primary cursor-pointer transition-colors">GYIK</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase text-xs tracking-widest mb-6">Hírlevél</h4>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email címed..."
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm flex-1 focus:outline-none focus:border-brand-primary/50"
              />
              <button className="bg-brand-primary text-black px-4 py-2 rounded-lg font-bold text-sm hover:bg-white transition-colors">
                OK
              </button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 text-center text-[10px] text-white/20 uppercase tracking-[0.2em]">
          © 2026 TechForge PC Shop. Minden jog fenntartva.
        </div>
      </footer>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        onClearCart={() => setCart([])}
      />

      <EditProductModal
        product={editingProduct}
        onClose={() => setEditingProduct(null)}
        onSave={handleUpdateProduct}
      />
    </div>
  );
}
