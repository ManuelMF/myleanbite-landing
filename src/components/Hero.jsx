import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-12 items-center py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            QR Pedidos Inteligentes para Restaurantes
          </h1>
          <p className="mt-6 text-lg text-gray-600 max-w-xl">
            Imagina que tus clientes escanean un QR, cada uno pide desde su
            móvil y la comanda llega unificada a cocina. Reduce errores, acelera
            la rotación de mesas y mejora la experiencia.
          </p>
          <div className="mt-8 flex gap-4">
            <a href="#demo" className="btn-primary">
              Agenda tu demo
            </a>
            <a
              href="#pricing"
              className="px-6 py-3 rounded-xl border border-indigo-200 text-indigo-600 font-semibold"
            >
              Ver planes
            </a>
          </div>
          <div className="mt-6 text-sm text-gray-500">
            Prueba gratuita de 15 días • Soporte y onboarding rápido
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative"
        >
          <img
            src="/hero-mockup.jpg"
            alt="Mockup app"
            className="w-full rounded-3xl shadow-2xl border border-gray-100"
          />
          <div className="absolute -bottom-6 left-6 bg-white rounded-xl p-4 shadow-lg flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-600 text-white rounded-lg flex items-center justify-center">
              ⭐
            </div>
            <div className="text-sm">
              <div className="font-semibold">Demo express</div>
              <div className="text-gray-500 text-xs">
                En menos de 10 minutos desde un QR real
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      <svg
        className="absolute right-0 top-0 -translate-y-20 opacity-20"
        width="500"
        height="500"
        viewBox="0 0 600 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="300" cy="300" r="300" fill="url(#g)" />
      </svg>
    </section>
  );
}
