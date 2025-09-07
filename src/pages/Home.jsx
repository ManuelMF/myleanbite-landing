import { motion } from "framer-motion";
import {
  CheckCircle,
  Smartphone,
  BarChart3,
  Users,
  Calendar,
  Quote,
  HelpCircle,
} from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* Hero */}
      <section className="relative bg-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold text-gray-900"
          >
            QR Pedidos Inteligentes para Restaurantes 🍽️
          </motion.h1>
          <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Optimiza la experiencia de tus clientes y digitaliza tu operación
            con pedidos directos desde la mesa.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <button className="px-6 py-3 rounded-2xl bg-indigo-600 text-white font-semibold shadow hover:bg-indigo-700">
              Solicita una demo
            </button>
            <button className="px-6 py-3 rounded-2xl bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300">
              Ver planes
            </button>
          </div>
        </div>
      </section>

      {/* Beneficios */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold mb-6">Beneficios principales</h2>
            <ul className="space-y-4">
              {[
                "Pedidos directos desde la mesa sin esperar camarero",
                "Comanda unificada para varios usuarios por mesa",
                "Integración directa con sistemas de cocina (KDS / TPVs)",
                "Sesiones seguras con token temporizado (10 min)",
                "Reducción de errores humanos en pedidos",
                "Mejora en rotación de mesas y satisfacción",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex items-center justify-center">
            <Smartphone className="w-40 h-40 text-indigo-600" />
          </div>
        </div>
      </section>

      {/* Planes */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">Planes y precios</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Básico",
                price: "29€/mes",
                features: [
                  "1 local",
                  "Pedidos QR ilimitados",
                  "Soporte básico",
                ],
              },
              {
                name: "Estándar",
                price: "59€/mes",
                features: [
                  "Integraciones TPV",
                  "Panel de control",
                  "Soporte prioritario",
                ],
              },
              {
                name: "Premium",
                price: "99€/mes",
                features: [
                  "Personalización marca blanca",
                  "Analytics avanzado",
                  "Soporte dedicado",
                ],
              },
            ].map((plan, i) => (
              <div
                key={i}
                className="bg-gray-50 rounded-2xl p-8 shadow hover:shadow-lg transition"
              >
                <h3 className="text-2xl font-semibold mb-4">{plan.name}</h3>
                <p className="text-4xl font-bold text-indigo-600 mb-6">
                  {plan.price}
                </p>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((f, j) => (
                    <li key={j} className="text-gray-700">
                      • {f}
                    </li>
                  ))}
                </ul>
                <button className="w-full px-4 py-2 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700">
                  Elegir {plan.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Público objetivo */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">¿Para quién es?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-white rounded-2xl shadow">
              <Users className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
              <p>Restaurantes con atención en mesa y cadenas</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow">
              <Smartphone className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
              <p>Bares, food courts y hoteles</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow">
              <BarChart3 className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
              <p>Locales turísticos con alto volumen</p>
            </div>
          </div>
        </div>
      </section>

      {/* Agenda demo */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6 flex items-center justify-center gap-2">
            <Calendar className="w-8 h-8 text-indigo-600" />
            Agenda una demo
          </h2>
          <p className="text-gray-600 mb-8">
            Déjanos tus datos y te mostraremos cómo funciona en menos de 10
            minutos.
          </p>
          <form className="grid gap-4 max-w-md mx-auto">
            <input
              type="text"
              placeholder="Nombre"
              className="px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              type="email"
              placeholder="Correo electrónico"
              className="px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              type="tel"
              placeholder="Teléfono"
              className="px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700">
              Agendar demo
            </button>
          </form>
        </div>
      </section>

      {/* Testimonios */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">
            Lo que dicen nuestros clientes
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                quote:
                  "Desde que usamos este sistema, reducimos los errores de pedidos un 40%.",
                author: "Restaurante La Plaza",
              },
              {
                quote:
                  "Los clientes están encantados, la rotación de mesas mejoró notablemente.",
                author: "Bar Central",
              },
            ].map((t, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-2xl shadow flex flex-col items-center"
              >
                <Quote className="w-8 h-8 text-indigo-600 mb-4" />
                <p className="text-gray-700 mb-4">“{t.quote}”</p>
                <span className="font-semibold text-gray-900">{t.author}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-12 text-center">
            Preguntas frecuentes
          </h2>
          <div className="space-y-6">
            {[
              {
                q: "¿Cómo se integra con mi TPV?",
                a: "Nuestro equipo te ayuda con la configuración inicial en menos de 24h.",
              },
              {
                q: "¿Necesitan mis clientes descargar una app?",
                a: "No, solo escanean el QR y acceden directamente desde su navegador.",
              },
              {
                q: "¿Puedo personalizar el diseño?",
                a: "Sí, el plan Premium incluye personalización de marca blanca.",
              },
            ].map((faq, i) => (
              <div key={i} className="p-6 bg-gray-50 rounded-2xl shadow">
                <div className="flex items-start gap-3">
                  <HelpCircle className="w-6 h-6 text-indigo-600" />
                  <div>
                    <h3 className="font-semibold text-gray-900">{faq.q}</h3>
                    <p className="text-gray-600">{faq.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="py-20 bg-indigo-600 text-white text-center">
        <h2 className="text-3xl font-bold mb-6">Prueba gratuita de 15 días</h2>
        <p className="mb-8 text-lg">
          Digitaliza tu restaurante en minutos y mejora la experiencia de tus
          clientes.
        </p>
        <button className="px-8 py-4 bg-white text-indigo-600 font-semibold rounded-2xl shadow hover:bg-gray-100">
          Solicitar demo ahora
        </button>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-gray-900 text-gray-400 text-center">
        <div className="mb-4 flex justify-center gap-6">
          <a href="#" className="hover:text-white">
            Contacto
          </a>
          <a href="#" className="hover:text-white">
            LinkedIn
          </a>
          <a href="#" className="hover:text-white">
            Política de privacidad
          </a>
        </div>
        <p>
          © {new Date().getFullYear()} MyLeanBite. Todos los derechos
          reservados.
        </p>
      </footer>
    </div>
  );
}
