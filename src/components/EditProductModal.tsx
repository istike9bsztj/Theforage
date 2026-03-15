import React, { useState, useEffect } from 'react';
import { X, Save, Image as ImageIcon } from 'lucide-react';
import { Product } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface EditProductModalProps {
  product: Product | null;
  onClose: () => void;
  onSave: (product: Product) => void;
}

export const EditProductModal: React.FC<EditProductModalProps> = ({
  product,
  onClose,
  onSave
}) => {
  const [imageUrl, setImageUrl] = useState('');

  useEffect(() => {
    if (product) {
      setImageUrl(product.image);
    }
  }, [product]);

  if (!product) return null;

  const handleSave = () => {
    onSave({ ...product, image: imageUrl });
  };

  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[80]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md glass rounded-3xl z-[90] overflow-hidden shadow-2xl"
          >
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ImageIcon className="w-5 h-5 text-brand-primary" />
                <h2 className="text-lg font-bold uppercase italic tracking-tighter">Kép szerkesztése</h2>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors text-white/40 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-white/40 uppercase tracking-wider">Termék neve</label>
                <div className="text-sm font-medium text-white/80">{product.name}</div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-white/40 uppercase tracking-wider">Kép URL címe</label>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-primary/50 transition-colors"
                />
              </div>

              <div className="aspect-video rounded-2xl overflow-hidden bg-white/5 border border-white/10">
                {imageUrl ? (
                  <img 
                    src={imageUrl} 
                    alt="Preview" 
                    className="w-full h-full object-cover"
                    onError={(e) => (e.currentTarget.src = 'https://picsum.photos/seed/error/800/450')}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white/20">
                    <ImageIcon className="w-8 h-8" />
                  </div>
                )}
              </div>
            </div>

            <div className="p-6 bg-white/5 flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 px-4 py-3 rounded-xl border border-white/10 text-sm font-bold uppercase tracking-widest hover:bg-white/5 transition-colors"
              >
                Mégse
              </button>
              <button
                onClick={handleSave}
                className="flex-1 bg-brand-primary text-black px-4 py-3 rounded-xl text-sm font-black uppercase tracking-widest hover:bg-white transition-colors flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4" />
                Mentés
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
