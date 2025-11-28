import React from "react";

export default function Stats() {
  const stats = [
    { num: "2 Million", label: "Customers" },
    { num: "1K", label: "Downloads" },
    { num: "$73 Million", label: "Transaction" },
    { num: "2.0", label: "Latest Version" },
  ];

  return (
    <section className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-4 gap-10 text-center py-14 px-6 md:px-28">
      {stats.map((s, i) => (
        <div key={i}>
          <h3 className="font-manrope text-4xl md:text-3xl font-medium text-primary mb-2">{s.num}</h3>
          <p className="font-semibold text-Neutral-50 text-sm mb-1">{s.label}</p>

          <p className="text-secondary text-sm max-w-[130px] sm:max-w-[120px] md:max-w-[180px] mx-auto">
            consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
          </p>
        </div>
      ))}
    </section>
  );
}
