import React, { useState } from 'react';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowLeft, CheckCircle2, Building2, User } from 'lucide-react';
import { CartItem, BillingInfo } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemove,
  onClearCart
}) => {
  const [step, setStep] = useState<'cart' | 'billing' | 'success'>('cart');
  const [billingInfo, setBillingInfo] = useState<BillingInfo>({
    fullName: '',
    email: '',
    phone: '',
    zipCode: '',
    city: '',
    address: '',
    taxNumber: '',
    isCompany: false
  });

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate order placement
    setStep('success');
    onClearCart();
  };

  const resetAndClose = () => {
    onClose();
    setTimeout(() => {
      setStep('cart');
      setBillingInfo({
        fullName: '',
        email: '',
        phone: '',
        zipCode: '',
        city: '',
        address: '',
        taxNumber: '',
        isCompany: false
      });
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-brand-dark border-l border-white/10 z-[70] flex flex-col shadow-2xl"
          >
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {step === 'billing' ? (
                  <button onClick={() => setStep('cart')} className="p-2 -ml-2 hover:bg-white/5 rounded-full transition-colors">
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                ) : (
                  <ShoppingBag className="w-6 h-6 text-brand-primary" />
                )}
                <h2 className="text-xl font-bold uppercase italic tracking-tighter">
                  {step === 'cart' ? 'Kosár' : step === 'billing' ? 'Számlázás' : 'Sikeres rendelés'}
                </h2>
              </div>
              <button onClick={resetAndClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {step === 'cart' && (
                <>
                  {items.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-white/40 space-y-4">
                      <ShoppingBag className="w-16 h-16 opacity-20" />
                      <p className="text-lg">A kosarad még üres</p>
                      <button 
                        onClick={onClose}
                        className="text-brand-primary hover:underline font-bold uppercase text-sm"
                      >
                        Vásárlás folytatása
                      </button>
                    </div>
                  ) : (
                    items.map((item) => (
                      <div key={item.id} className="flex gap-4 group">
                        <div className="w-20 h-20 rounded-xl overflow-hidden bg-white/5 flex-shrink-0">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-sm leading-tight mb-1">{item.name}</h4>
                          <div className="text-brand-primary font-bold text-sm mb-3">
                            {item.price.toLocaleString()} Ft
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center bg-white/5 rounded-lg border border-white/10">
                              <button 
                                onClick={() => onUpdateQuantity(item.id, -1)}
                                className="p-1.5 hover:text-brand-primary transition-colors"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-8 text-center text-xs font-bold">{item.quantity}</span>
                              <button 
                                onClick={() => onUpdateQuantity(item.id, 1)}
                                className="p-1.5 hover:text-brand-primary transition-colors"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <button 
                              onClick={() => onRemove(item.id)}
                              className="text-white/20 hover:text-red-500 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </>
              )}

              {step === 'billing' && (
                <form id="checkout-form" onSubmit={handleCheckout} className="space-y-6">
                  <div className="flex p-1 bg-white/5 rounded-xl border border-white/10">
                    <button
                      type="button"
                      onClick={() => setBillingInfo({ ...billingInfo, isCompany: false })}
                      className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-bold uppercase transition-all ${!billingInfo.isCompany ? 'bg-brand-primary text-black' : 'text-white/40 hover:text-white'}`}
                    >
                      <User className="w-3.5 h-3.5" />
                      Magánszemély
                    </button>
                    <button
                      type="button"
                      onClick={() => setBillingInfo({ ...billingInfo, isCompany: true })}
                      className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-bold uppercase transition-all ${billingInfo.isCompany ? 'bg-brand-primary text-black' : 'text-white/40 hover:text-white'}`}
                    >
                      <Building2 className="w-3.5 h-3.5" />
                      Cég
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest ml-1">Teljes Név / Cégnév</label>
                      <input
                        required
                        type="text"
                        value={billingInfo.fullName}
                        onChange={(e) => setBillingInfo({ ...billingInfo, fullName: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-primary/50"
                        placeholder="Minta János"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest ml-1">Email</label>
                        <input
                          required
                          type="email"
                          value={billingInfo.email}
                          onChange={(e) => setBillingInfo({ ...billingInfo, email: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-primary/50"
                          placeholder="janos@pelda.hu"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest ml-1">Telefon</label>
                        <input
                          required
                          type="tel"
                          value={billingInfo.phone}
                          onChange={(e) => setBillingInfo({ ...billingInfo, phone: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-primary/50"
                          placeholder="+36 30 123 4567"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest ml-1">Irsz.</label>
                        <input
                          required
                          type="text"
                          value={billingInfo.zipCode}
                          onChange={(e) => setBillingInfo({ ...billingInfo, zipCode: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-primary/50"
                          placeholder="1234"
                        />
                      </div>
                      <div className="col-span-2 space-y-1.5">
                        <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest ml-1">Város</label>
                        <input
                          required
                          type="text"
                          value={billingInfo.city}
                          onChange={(e) => setBillingInfo({ ...billingInfo, city: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-primary/50"
                          placeholder="Budapest"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest ml-1">Cím (utca, házszám)</label>
                      <input
                        required
                        type="text"
                        value={billingInfo.address}
                        onChange={(e) => setBillingInfo({ ...billingInfo, address: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-primary/50"
                        placeholder="Fő utca 1."
                      />
                    </div>

                    {billingInfo.isCompany && (
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest ml-1">Adószám</label>
                        <input
                          required
                          type="text"
                          value={billingInfo.taxNumber}
                          onChange={(e) => setBillingInfo({ ...billingInfo, taxNumber: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-primary/50"
                          placeholder="12345678-1-12"
                        />
                      </div>
                    )}
                  </div>
                </form>
              )}

              {step === 'success' && (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                  <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-10 h-10 text-green-500" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-black uppercase italic tracking-tighter">Köszönjük a rendelést!</h3>
                    <p className="text-white/40 text-sm">A visszaigazoló emailt és a számlát hamarosan küldjük a megadott címre.</p>
                  </div>
                  <button 
                    onClick={resetAndClose}
                    className="bg-white/5 border border-white/10 px-8 py-3 rounded-xl font-bold uppercase text-xs tracking-widest hover:bg-white hover:text-black transition-all"
                  >
                    Vissza a főoldalra
                  </button>
                </div>
              )}
            </div>

            {items.length > 0 && step !== 'success' && (
              <div className="p-6 border-t border-white/10 bg-white/5 space-y-4">
                <div className="flex items-center justify-between text-lg font-bold">
                  <span className="text-white/60 uppercase text-sm">Összesen</span>
                  <span className="text-brand-primary">{total.toLocaleString()} Ft</span>
                </div>
                {step === 'cart' ? (
                  <button 
                    onClick={() => setStep('billing')}
                    className="w-full bg-brand-primary text-black font-black py-4 rounded-xl hover:bg-white transition-colors uppercase tracking-widest text-sm"
                  >
                    Pénztár
                  </button>
                ) : (
                  <button 
                    form="checkout-form"
                    type="submit"
                    className="w-full bg-brand-primary text-black font-black py-4 rounded-xl hover:bg-white transition-colors uppercase tracking-widest text-sm"
                  >
                    Rendelés leadása
                  </button>
                )}
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
