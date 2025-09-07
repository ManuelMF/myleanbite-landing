import { useState } from "react";
import apiConfig from "../services/api.config";

export default function DemoForm() {
  const [status, setStatus] = useState(null);
  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const payload = Object.fromEntries(form);
    try {
      await fetch(`${apiConfig.host}/demo`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      setStatus("ok");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };
  return (
    <section id="demo" className="py-20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="card text-center">
          <h3 className="text-2xl font-bold">Agenda una demo (15 min)</h3>
          <p className="text-gray-600 mt-2">
            Déjanos tus datos y te contactamos para una demo express.
          </p>
          <form
            onSubmit={handleSubmit}
            className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            <input
              name="name"
              required
              placeholder="Nombre"
              className="px-4 py-3 border rounded-xl"
            />
            <input
              name="email"
              type="email"
              required
              placeholder="Correo"
              className="px-4 py-3 border rounded-xl"
            />
            <input
              name="phone"
              placeholder="Teléfono"
              className="px-4 py-3 border rounded-xl"
            />
            <textarea
              name="notes"
              placeholder="Notas (opcional)"
              className="md:col-span-3 px-4 py-3 border rounded-xl"
            />
            <button type="submit" className="md:col-span-3 btn-primary">
              Solicitar demo
            </button>
          </form>
          {status === "ok" && (
            <div className="mt-4 text-green-600">
              Gracias — te contactamos en breve.
            </div>
          )}
          {status === "error" && (
            <div className="mt-4 text-red-600">
              Error — intenta de nuevo o escríbenos a contacto@myleanbite.com
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
