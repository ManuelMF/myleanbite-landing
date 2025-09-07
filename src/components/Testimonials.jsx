export default function Testimonials() {
  const data = [
    {
      photo: "/client1.jpg",
      quote: "Reducimos errores un 40% y la rotación mejoró.",
      author: "Restaurante La Plaza",
    },
    {
      photo: "/client2.jpg",
      quote: "Impresionante onboarding y soporte.",
      author: "Bar Central",
    },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold">Lo que dicen nuestros clientes</h2>
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          {data.map((t, i) => (
            <div key={i} className="card flex items-start gap-4">
              <img
                src={t.photo}
                alt={t.author}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div>
                <p className="text-gray-700">“{t.quote}”</p>
                <div className="mt-2 font-semibold">{t.author}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
