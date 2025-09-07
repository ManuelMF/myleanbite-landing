// src/components/Navbar.jsx
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="backdrop-blur bg-white/70 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center">
            <img
              src="/logo.ico"
              alt="MyLeanBite Logo"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="font-semibold">MyLeanBite</div>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#how" className="hover:text-indigo-600">
            Cómo funciona
          </a>
          <a href="#features" className="hover:text-indigo-600">
            Beneficios
          </a>
          <a href="#pricing" className="hover:text-indigo-600">
            Planes
          </a>
          <a href="#demo" className="ml-2 btn-primary">
            Agenda demo
          </a>
        </nav>
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="menu"
        >
          ☰
        </button>
      </div>
      {open && (
        <div className="md:hidden px-6 pb-6">
          <a href="#how" className="block py-2">
            Cómo funciona
          </a>
          <a href="#features" className="block py-2">
            Beneficios
          </a>
          <a href="#pricing" className="block py-2">
            Planes
          </a>
          <a href="#demo" className="block py-2">
            Agenda demo
          </a>
        </div>
      )}
    </header>
  );
}
