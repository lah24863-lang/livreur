"use client";

import Link from "next/link";
import { Home, UtensilsCrossed, ShoppingBag, Receipt, User } from "lucide-react";

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-100 bg-white lg:hidden">
      <div className="flex items-center justify-around">
        <Link
          href="/"
          className="flex flex-col items-center justify-center w-full py-3 text-xs font-medium text-red-600 transition hover:bg-slate-50"
        >
          <Home className="h-6 w-6 mb-1" />
          <span>Accueil</span>
        </Link>
        <Link
          href="/restaurants"
          className="flex flex-col items-center justify-center w-full py-3 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
        >
          <UtensilsCrossed className="h-6 w-6 mb-1" />
          <span>Restaurants</span>
        </Link>
        <Link
          href="#"
          className="flex flex-col items-center justify-center w-full py-3 text-xs font-medium text-slate-600 transition hover:bg-slate-50 relative"
        >
          <div className="relative">
            <ShoppingBag className="h-6 w-6 mb-1" />
            <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-red-600 text-white flex items-center justify-center text-xs font-bold">
              3
            </span>
          </div>
          <span>Panier</span>
        </Link>
        <Link
          href="#"
          className="flex flex-col items-center justify-center w-full py-3 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
        >
          <Receipt className="h-6 w-6 mb-1" />
          <span>Commandes</span>
        </Link>
        <Link
          href="#"
          className="flex flex-col items-center justify-center w-full py-3 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
        >
          <User className="h-6 w-6 mb-1" />
          <span>Profil</span>
        </Link>
      </div>
    </nav>
  );
}
