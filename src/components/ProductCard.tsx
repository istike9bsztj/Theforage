import React from 'react';
import { Product } from '../types';
import { ShoppingCart, Plus, Info, Edit3 } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  isAdminMode: boolean;
  onEdit: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  onAddToCart,
  isAdminMode,
  onEdit
}) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="glass rounded-2xl overflow-hidden neo-border group flex flex-col relative"
    >
      {isAdminMode && (
        <button
          onClick={() => onEdit(product)}
          className="absolute top-3 right-3 z-10 bg-brand-primary text-black p-2 rounded-lg shadow-lg hover:bg-white transition-colors"
        >
          <Edit3 className="w-4 h-4" />
        </button>
      )}
      <div className="relative aspect-square overflow-hidden bg-white/5">
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1">
          <span className="bg-black/60 backdrop-blur-md text-[10px] uppercase font-bold px-2 py-1 rounded border border-white/10">
            {product.subCategory}
          </span>
          {product.isGaming && (
            <span className="bg-brand-primary text-black text-[10px] uppercase font-bold px-2 py-1 rounded">
              GAMER
            </span>
          )}
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-bold text-lg leading-tight mb-2 group-hover:text-brand-primary transition-colors">
          {product.name}
        </h3>
        
        <div className="mt-auto">
          <div className="flex flex-wrap gap-2 mb-4">
            {Object.entries(product.specs).map(([key, value]) => (
              <div key={key} className="text-[10px] text-white/40 uppercase tracking-wider bg-white/5 px-2 py-0.5 rounded">
                <span className="font-bold text-white/60">{key}:</span> {value}
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-[10px] text-white/40 uppercase font-bold">Ár</div>
              <div className="text-xl font-black text-brand-primary">
                {product.price.toLocaleString()} Ft
              </div>
            </div>
            <button
              onClick={() => onAddToCart(product)}
              className="bg-white text-black p-3 rounded-xl hover:bg-brand-primary transition-colors active:scale-95"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
