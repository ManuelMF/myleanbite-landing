export default function Pricing() {
  const plans = [
    {
      name: "Básico",
      price: "59€/mes",
      bullets: ["1 local", "Pedidos QR ilimitados", "Soporte básico"],
    },
    {
      name: "Premium",
      price: "99€/mes",
      bullets: [
        "Los clientes pueden pagar al pedir",
        "Analytics avanzados",
        "Soporte dedicado",
      ],
      highlighted: true, // marcar este plan como destacado
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold">Planes y precios</h2>
        <p className="text-gray-600 mt-2">
          Modelo SaaS mensual por local. Setup e integraciones opcionales.
        </p>

        {/* Flex en desktop */}
        <div className="mt-12 flex flex-col md:flex-row justify-center gap-8">
          {plans.map((p, i) => (
            <div
              key={i}
              className={`w-full max-w-sm rounded-2xl border bg-white p-6 text-left shadow transition hover:shadow-lg ${
                p.highlighted
                  ? "border-indigo-600 ring-2 ring-indigo-100 scale-105"
                  : "border-gray-200"
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold">{p.name}</h3>
                <div className="text-indigo-600 font-bold text-2xl">
                  {p.price}
                </div>
              </div>
              <ul className="mt-6 space-y-3 text-gray-700">
                {p.bullets.map((b, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="text-indigo-500">✔</span>
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <a
                  href="#demo"
                  className={`block w-full rounded-xl px-5 py-3 text-center font-semibold transition ${
                    p.highlighted
                      ? "bg-indigo-600 text-white hover:bg-indigo-700"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  Comenzar {p.name}
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-sm text-gray-500">
          Setup inicial desde 99€ • Integraciones con delivery y TPV como
          upsells
        </div>
      </div>
    </section>
  );
}
