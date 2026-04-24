import Link from "next/link";
import { Menu, Search, User } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <button className="rounded-md p-2 hover:bg-slate-100 transition-colors">
            <Menu className="h-5 w-5 text-slate-600" />
            <span className="sr-only">Open menu</span>
          </button>
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">Σ</span>
            </div>
            <span className="font-bold text-xl text-slate-800 tracking-tight">
              Tomiyo
            </span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="/subject/math"
            className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors"
          >
            Математик
          </Link>
          <Link
            href="/subject/chemistry"
            className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors"
          >
            Хими
          </Link>
          <Link
            href="/subject/physics"
            className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors"
          >
            Физик
          </Link>
          <Link
            href="/subject/geometry"
            className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors"
          >
            Геометр
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <button className="bg-slate-900 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-slate-800 transition-colors">
            Нэвтрэх
          </button>
        </div>
      </div>
    </header>
  );
}
