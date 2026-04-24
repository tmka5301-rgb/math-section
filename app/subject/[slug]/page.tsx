import Link from 'next/link';
import { ArrowLeft, BookOpen, Calculator, PlaySquare } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Chatbot from '@/components/Chatbot';

// This is a placeholder data structure. The user mentioned they will fetch this via API later.
const SUBJECT_DATA: Record<string, any> = {
  math: {
    title: 'Математик',
    theme: 'text-indigo-600',
    bg: 'bg-indigo-100',
    border: 'border-indigo-200',
    formulas: [
      {
        id: 'pythagorean',
        name: 'Пифагорын теорем',
        description: 'The fundamental relationship in Euclidean geometry among the three sides of a right triangle.',
        formula: 'a² + b² = c²',
        example: 'If a = 3, b = 4 => c = √(9 + 16) => c = 5'
      },
      {
        id: 'quadratic',
        name: 'Quadratic Formula',
        description: 'The solution of the quadratic equation ax² + bx + c = 0.',
        formula: 'x = (-b ± √(b² - 4ac)) / 2a',
        example: 'For x² - 5x + 6 = 0, a=1, b=-5, c=6 => x = 2 or x = 3'
      }
    ]
  },
  physics: {
    title: 'Физик',
    theme: 'text-rose-600',
    bg: 'bg-rose-100',
    border: 'border-rose-200',
    formulas: [
      {
        id: 'relativity',
        name: 'Mass-Energy Equivalence',
        description: 'Energy equals mass times the speed of light squared.',
        formula: 'E = mc²',
        example: 'm = 1kg => E = 1 * (3 * 10⁸)² = 9 * 10¹⁶ Joules'
      },
      {
        id: 'newton2',
        name: 'Newton\'s Second Law',
        description: 'The acceleration of an object as produced by a net force is directly proportional to the magnitude of the net force.',
        formula: 'F = m a',
        example: 'm = 10kg, a = 2m/s² => F = 20 N'
      }
    ]
  },
  chemistry: {
    title: 'Хими',
    theme: 'text-emerald-600',
    bg: 'bg-emerald-100',
    border: 'border-emerald-200',
    formulas: [
      {
        id: 'ideal-gas',
        name: 'Ideal Gas Law',
        description: 'The equation of state of a hypothetical ideal gas.',
        formula: 'PV = nRT',
        example: 'Calculate volume (V) given P, n, R, and T.'
      },
      {
        id: 'molarity',
        name: 'Molarity',
        description: 'The amount of a substance in a certain volume of solution.',
        formula: 'M = n / V',
        example: 'n = 2 moles, V = 1 Liter => M = 2 mol/L'
      }
    ]
  },
  geometry: {
    title: 'Геометр',
    theme: 'text-blue-600',
    bg: 'bg-blue-100',
    border: 'border-blue-200',
    formulas: [
      {
        id: 'circle-area',
        name: 'Area of a Circle',
        description: 'The area enclosed by a circle of radius r.',
        formula: 'A = πr²',
        example: 'r = 5 => A = 25π ≈ 78.54'
      },
      {
        id: 'sphere-vol',
        name: 'Volume of a Sphere',
        description: 'The amount of space inside a sphere.',
        formula: 'V = 4/3 πr³',
        example: 'r = 3 => V = 4/3 * π * 27 = 36π'
      }
    ]
  }
};

export default async function SubjectPage({ params }: { params: Promise<{ slug: string }> }) {
  // Normally you would fetch data here based on params.slug.
  // We use mock data for now.
  const resolvedParams = await params;
  const subject = SUBJECT_DATA[resolvedParams.slug] || SUBJECT_DATA['math'];

  return (
    <>
      <Header />
      <main className="flex-1 bg-slate-50">
        
        {/* Subject Header */}
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <Link 
              href="/"
              className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors mb-8"
            >
              <ArrowLeft className="mr-2 h-4 w-4" /> Буцах
            </Link>
            
            <div className="flex items-center gap-4">
              <div className={`p-4 rounded-2xl border ${subject.bg} ${subject.border}`}>
                <BookOpen className={`w-8 h-8 ${subject.theme}`} />
              </div>
              <div>
                <h1 className="font-display text-4xl font-bold text-slate-900 capitalize">
                  {subject.title}
                </h1>
                <p className="text-slate-500 mt-2 font-mono text-sm tracking-wide">
                  Хичээлийн томьёонууд болон жишээ бодлогууд
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Formulas List */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8">
              {subject.formulas.map((item: any, idx: number) => (
                <div 
                  key={item.id}
                  className="rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow overflow-hidden"
                >
                  <div className="p-8 md:p-10 flex flex-col lg:flex-row gap-10">
                    {/* Left: Info */}
                    <div className="flex-1">
                      <div className="text-[10px] font-bold tracking-[0.2em] text-slate-400 uppercase mb-3">
                        МОДУЛЬ {String(idx + 1).padStart(2, '0')}
                      </div>
                      <h3 className="font-display text-2xl font-bold text-slate-800 mb-4">
                        {item.name}
                      </h3>
                      <p className="text-slate-600 leading-relaxed font-sans mb-8">
                        {item.description}
                      </p>
                      
                      <div className="flex items-center gap-4">
                        <button className="inline-flex items-center rounded-lg bg-slate-100 px-6 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-200 transition-colors">
                          <PlaySquare className="mr-2 h-4 w-4 text-slate-500" /> Тайлбар үзэх
                        </button>
                      </div>
                    </div>
                    
                    {/* Right: Formula Display */}
                    <div className="flex-1 flex flex-col gap-4">
                      {/* Formula Card */}
                      <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-8 flex items-center justify-center min-h-[160px]">
                        <div className={`font-mono text-4xl lg:text-5xl font-bold tracking-tight text-indigo-700`}>
                          {item.formula}
                        </div>
                      </div>
                      
                      {/* Example Box */}
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
                        <div className="flex items-center gap-2 mb-3">
                          <Calculator className="w-4 h-4 text-slate-500" />
                          <span className="text-xs font-semibold tracking-wide text-slate-600 uppercase">Жишээ бодлого</span>
                        </div>
                        <div className="font-mono text-sm text-slate-700">
                          {item.example}
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              ))}
            </div>
            
            {/* API Placeholder Note */}
            <div className="mt-16 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
              <div className="mx-auto w-12 h-12 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-slate-400" />
              </div>
              <h3 className="text-lg font-medium text-slate-800 mb-2">API Integration Ready</h3>
              <p className="text-slate-500 text-sm max-w-md mx-auto">
                Энд таны API-с ирэх томьёо, жишээ бодлогууд нэмэгдэн жагсах контайнерууд байна.
              </p>
            </div>
          </div>
        </section>

      </main>
      <Footer />
      <Chatbot />
    </>
  );
}
