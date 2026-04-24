export default function Footer() {
  return (
    <footer className="w-full border-t border-slate-200 bg-white py-4 mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} FormulaHub - Боловсролын нээлттэй сан
          </p>
          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-indigo-600 transition-colors">Тусламж</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Нууцлал</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Холбоо барих</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
