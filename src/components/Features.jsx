import { CheckCircle } from "lucide-react";

export default function Features() {
  const items = [
    "Sesiones seguras con token temporizado (10 min)",
    "Comanda unificada por mesa",
    "Integración con TPV / KDS",
    "Sin navegación inversa: control y seguridad",
    "Panel de control y analytics",
    "Soporte y onboarding rápido",
  ];
  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-bold">Beneficios que importan</h2>
            <p className="text-gray-600 mt-2">
              Diseñado para restaurantes que quieren ahorrar tiempo y mejorar la
              experiencia.
            </p>
            <ul className="mt-6 grid sm:grid-cols-2 gap-4">
              {items.map((it, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 bg-white p-4 rounded-lg shadow-sm"
                >
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                  <div className="text-sm text-gray-700">{it}</div>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <img
              src="/dashboard-preview.png"
              alt="Dashboard preview"
              className="rounded-2xl shadow-lg border border-gray-100"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
