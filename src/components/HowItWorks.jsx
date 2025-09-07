import { motion } from "framer-motion";

export default function HowItWorks() {
  const steps = [
    {
      title: "Escanea el QR",
      desc: "Desde la mesa el cliente accede al menú sin app.",
    },
    {
      title: "Pide y confirma",
      desc: "Cada comensal puede pedir y la comanda queda unificada.",
    },
    {
      title: "Llega a cocina",
      desc: "Integración con KDS/TPV y control total de órdenes.",
    },
  ];
  return (
    <section id="how" className="py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold">Cómo funciona</h2>
        <p className="text-gray-600 mt-2">
          Tres pasos sencillos para digitalizar tu servicio de mesa.
        </p>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="card text-left"
            >
              <div className="w-12 h-12 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold">
                {i + 1}
              </div>
              <h3 className="mt-4 font-semibold">{s.title}</h3>
              <p className="text-gray-600 mt-2">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
