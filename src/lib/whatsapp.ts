export interface CartItem {
  id: string;
  title: string;
  restaurantName: string;
  quantity: number;
}

export function buildWhatsAppUrl(items: CartItem[], restaurantName: string) {
  const phone = process.env.NEXT_PUBLIC_WHATSAPP ?? "+212600000000";
  const lines = [
    "Bonjour,",
    "Je souhaite passer une commande.",
    "",
    `Restaurant : ${restaurantName}`,
    "Produits :",
    ...items.map((item) => `• ${item.title} ×${item.quantity}`),
    "",
    "Merci.",
  ];

  const text = lines.join("\n");
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}
