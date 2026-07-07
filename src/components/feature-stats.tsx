export function FeatureStats() {
  const features = [
    {
      icon: "🚚",
      label: "24/7",
      title: "Service disponible",
    },
    {
      icon: "⚡",
      label: "20-35 min",
      title: "Livraison rapide",
    },
    {
      icon: "✅",
      label: "100%",
      title: "Service fiable et sécurisé",
    },
    {
      icon: "👥",
      label: "500+",
      title: "Restaurants partenaires",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {features.map((feature, index) => (
        <div
          key={index}
          className="rounded-2xl border border-slate-200 bg-white p-6 text-center"
        >
          <span className="block text-4xl mb-3">{feature.icon}</span>
          <p className="text-sm font-bold text-slate-900">{feature.label}</p>
          <p className="text-xs text-slate-600 mt-2">{feature.title}</p>
        </div>
      ))}
    </div>
  );
}
