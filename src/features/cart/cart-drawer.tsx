"use client";

import { useMemo, useState } from "react";
import { ShoppingCart, Trash2, Minus, Plus, MessageCircle } from "lucide-react";
import { useCart } from "@/features/cart/cart-context";

export function CartDrawer() {
  const { items, removeItem, updateQuantity, clearCart, totalItems, whatsappUrl } = useCart();
  const [open, setOpen] = useState(false);

  const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items]);

  return (
    <>
      <button
        type="button"
        aria-label="Ouvrir le panier"
        onClick={() => setOpen(true)}
        className="fixed bottom-4 right-4 z-40 flex items-center gap-3 rounded-full bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-lg"
      >
        <ShoppingCart className="h-5 w-5" />
        <span>{totalItems} article{totalItems > 1 ? "s" : ""}</span>
      </button>

      {open ? (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm" onClick={() => setOpen(false)}>
          <div className="absolute bottom-0 left-0 right-0 rounded-t-[2rem] bg-white p-6 shadow-2xl" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-600">Panier</p>
                <h2 className="mt-1 text-2xl font-semibold text-slate-900">Votre commande</h2>
              </div>
              <button type="button" onClick={() => setOpen(false)} className="rounded-full p-2 text-slate-500 hover:bg-slate-100">
                ✕
              </button>
            </div>

            {items.length === 0 ? (
              <div className="mt-8 rounded-3xl bg-slate-50 p-6 text-center">
                <p className="text-lg font-semibold text-slate-900">Votre panier est vide</p>
                <p className="mt-2 text-sm text-slate-600">Ajoutez des produits pour continuer la commande.</p>
              </div>
            ) : (
              <div className="mt-6 space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="rounded-2xl border border-slate-200 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-slate-900">{item.title}</p>
                        <p className="mt-1 text-sm text-slate-600">{item.restaurantName}</p>
                      </div>
                      <button type="button" onClick={() => removeItem(item.id)} className="rounded-full p-2 text-slate-500 hover:bg-slate-100">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-2 rounded-full border border-slate-200 p-1">
                        <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)} className="rounded-full p-2 hover:bg-slate-100">
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="min-w-8 text-center font-semibold">{item.quantity}</span>
                        <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)} className="rounded-full p-2 hover:bg-slate-100">
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="text-sm font-semibold text-slate-900">{item.quantity} ×</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-8 space-y-3 border-t border-slate-200 pt-4">
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>Articles</span>
                <span>{subtotal}</span>
              </div>
              <button
                type="button"
                onClick={clearCart}
                className="w-full rounded-full border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Vider le panier
              </button>
              <a
                href={whatsappUrl}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                Commander via WhatsApp
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
