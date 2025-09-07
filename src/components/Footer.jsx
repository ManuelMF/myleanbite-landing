export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center">
            <img
              src="/logo.ico"
              alt="MyLeanBite Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <div className="font-semibold">MyLeanBite</div>
            <div className="text-sm text-gray-500">
              Digitaliza tu restaurante
            </div>
          </div>
        </div>
        <div className="text-sm">
          <a href="#" className="mr-4 hover:text-white">
            Contacto
          </a>
          <a href="#" className="mr-4 hover:text-white">
            Política de privacidad
          </a>
          <span>© {new Date().getFullYear()} MyLeanBite</span>
        </div>
      </div>
    </footer>
  );
}
