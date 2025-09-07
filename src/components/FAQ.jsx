export default function FAQ() {
  const faqs = [
    {
      q: "¿Cómo integramos con el TPV?",
      a: "Trabajamos con tu proveedor para integrar la comanda o vía webhooks según el TPV.",
    },
    {
      q: "¿Necesitan app los clientes?",
      a: "No. El acceso es vía navegador tras escanear el QR.",
    },
    {
      q: "¿Qué pasa si se desconecta el internet?",
      a: "Las órdenes locales se guardan temporalmente y se sincronizan cuando vuelve la conexión.",
    },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center">Preguntas frecuentes</h2>
        <div className="mt-8 space-y-4">
          {faqs.map((f, i) => (
            <details key={i} className="card">
              <summary className="font-semibold cursor-pointer">{f.q}</summary>
              <p className="mt-2 text-gray-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
