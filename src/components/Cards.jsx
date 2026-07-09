function Cards({ icon, title, description, color = "teal" }) {
  const colorClasses = {
    teal: "bg-teal-50 text-teal-600 group-hover:bg-teal-600 group-hover:text-white",
    blue: "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white",
    purple:
      "bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white",
    coral:
      "bg-coral-50 text-coral-600 group-hover:bg-coral-600 group-hover:text-white",
    navy: "bg-navy/10 text-navy group-hover:bg-navy group-hover:text-white",
  };

  return (
    <div className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 card-hover border border-gray-100">
      <div
        className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl transition-all duration-300 ${colorClasses[color] || colorClasses.teal}`}
      >
        {icon}
      </div>
      <h3 className="text-xl font-bold text-navy mt-4 mb-2 group-hover:text-teal-600 transition-colors">
        {title}
      </h3>
      <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
    </div>
  );
}

export default Cards;
