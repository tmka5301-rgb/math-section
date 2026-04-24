import Link from 'next/link';
import { ArrowRight, TestTube2, Shapes, Atom, Sigma } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Chatbot from '@/components/Chatbot';

const SUBJECTS = [
  {
    id: 'math',
    title: 'Математик',
    description: 'Алгебр, тригонометр, функц',
    color: 'from-blue-600 to-indigo-600',
    icon: Sigma,
    theme: '#4f46e5', // indigo-600
    bgLight: 'bg-indigo-100',
    textLight: 'text-indigo-600',
    count: '124 Томьёо'
  },
  {
    id: 'chemistry',
    title: 'Хими',
    description: 'Урвал, молекул, үелэх систем',
    color: 'from-emerald-600 to-teal-600',
    icon: TestTube2,
    theme: '#059669', // emerald-600
    bgLight: 'bg-emerald-100',
    textLight: 'text-emerald-600',
    count: '86 Томьёо'
  },
  {
    id: 'physics',
    title: 'Физик',
    description: 'Механик, цахилгаан, квант',
    color: 'from-purple-600 to-fuchsia-600',
    icon: Atom,
    theme: '#e11d48', // rose-600 (modified to match reference)
    bgLight: 'bg-rose-100',
    textLight: 'text-rose-600',
    count: '112 Томьёо'
  },
  {
    id: 'geometry',
    title: 'Геометр',
    description: 'Дүрс, талбай, стереометр',
    color: 'from-rose-600 to-pink-600',
    icon: Shapes,
    theme: '#2563eb', // blue-600
    bgLight: 'bg-blue-100',
    textLight: 'text-blue-600',
    count: '95 Томьёо'
  }
];

const DETAILED_SECTIONS = [
  {
    ...SUBJECTS[0],
    extDescription: 'Алгебр, геометр, математик анализ болон магадлал статистикийн нарийн нийлмэл ухагдахуунуудыг хялбарчлан сурах хэсэг. Суурь тооцооллоос эхлээд гүнзгийрүүлсэн шатны бүх томьёо энд багтсан болно.',
    sampleFormula: 'x = (-b ± √(b² - 4ac)) / 2a',
    formulaTitle: 'Квадрат тэгшитгэл'
  },
  {
    ...SUBJECTS[1],
    extDescription: 'Урвалын тэгшитгэл тэнцүүлэх, молийн масс тооцоолох, үелэх систем болон органик бус химийн үндсэн зүй тогтлуудыг энгийнээр тайлбарлаж харуулна.',
    sampleFormula: 'PV = nRT',
    formulaTitle: 'Идеаль хийн төлөвийн тэгшитгэл'
  },
  {
    ...SUBJECTS[2],
    extDescription: 'Сонгодог механикаас эхлээд цахилгаан соронзон, термодинамик болон квант физик хүртэлх байгалийн хуулиуд болон тэдгээрийн хэрэглээг багтаасан цогц мэдээлэл.',
    sampleFormula: 'E = mc²',
    formulaTitle: 'Масс ба энергийн хамаарал'
  },
  {
    ...SUBJECTS[3],
    extDescription: 'Хавтгайн дүрсүүд болон огторгуйн биетүүдийн талбай, эзэлхүүн, периметр олох чухал томьёонууд ба тэдгээрийн баталгаанаас бүрдсэн хэрэгтэй хэсэг.',
    sampleFormula: 'V = 4/3 πr³',
    formulaTitle: 'Бөмбөрцгийн эзэлхүүн'
  }
];

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-24 pb-16 px-12">
          <div className="absolute inset-0 bg-slate-50">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-indigo-200/30 blur-[100px] rounded-full pointer-events-none" />
          </div>
          
          <div className="relative mx-auto max-w-2xl flex flex-col items-center justify-center text-center">
            <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
              Хичээлийн бүх томьёог нэг дороос
            </h1>
            <p className="text-slate-600 text-lg">
              Бид математик, физик, хими, геометрын хамгийн чухал томьёонуудыг тайлбар, жишээ бодлогын хамт нэгтгэлээ. Та хүссэн хичээлээ сонгоод суралцаарай.
            </p>
          </div>
        </section>

        {/* Subjects Section */}
        <section id="subjects" className="pb-20 sm:pb-32 relative bg-slate-50 px-12">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {SUBJECTS.map((subject) => {
                const Icon = subject.icon;
                return (
                  <Link 
                    key={subject.id} 
                    href={`/subject/${subject.id}`}
                    className="group bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:-translate-y-1 hover:shadow-[0_10px_25px_-5px_rgba(0,0,0,0.1)] transition-all cursor-pointer flex flex-col"
                  >
                    <div className={`w-12 h-12 ${subject.bgLight} ${subject.textLight} rounded-xl flex items-center justify-center mb-4 text-2xl font-bold`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    
                    <h3 className="font-bold text-lg text-slate-800">
                      {subject.title}
                    </h3>
                    
                    <p className="text-slate-500 text-sm mt-1 mb-8 flex-1">
                      {subject.description}
                    </p>
                    
                    <div className="mt-auto flex justify-between items-center">
                      <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded font-medium inline-block">
                        {subject.count}
                      </span>
                      <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-600 transition-colors" />
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Featured Banner */}
            <div className="bg-indigo-50 rounded-2xl p-6 border border-indigo-100 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex gap-4 md:gap-8 flex-col md:flex-row items-center w-full md:w-auto text-center md:text-left">
                <div>
                  <span className="text-xs font-bold text-indigo-500 uppercase tracking-widest">
                    Өдрийн онцлох
                  </span>
                  <h4 className="text-indigo-900 font-bold text-xl mt-1">
                    Пифагорын теорем
                  </h4>
                </div>
                <div className="font-mono bg-white px-4 py-2 rounded-lg border border-indigo-200 text-indigo-700 font-bold text-lg">
                  a² + b² = c²
                </div>
              </div>
              <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors whitespace-nowrap">
                Дэлгэрэнгүй харах
              </button>
            </div>
            
          </div>
        </section>

        {/* Detailed Sections (Нэг нэгээрээ дэлгэрэнгүй) */}
        <section className="bg-white border-t border-slate-200">
          {DETAILED_SECTIONS.map((subject, idx) => {
            const Icon = subject.icon;
            const isEven = idx % 2 === 0;
            return (
              <div key={`detail-${subject.id}`} className={`py-20 px-4 sm:px-12 ${isEven ? 'bg-white' : 'bg-slate-50'} border-b border-slate-100`}>
                <div className={`mx-auto max-w-7xl flex flex-col md:flex-row items-center gap-12 lg:gap-20 ${isEven ? '' : 'md:flex-row-reverse'}`}>
                  
                  {/* Text Focus */}
                  <div className="flex-1 w-full">
                    <div className={`w-14 h-14 ${subject.bgLight} ${subject.textLight} rounded-2xl flex items-center justify-center mb-6`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
                      {subject.title}
                    </h2>
                    <p className="text-slate-600 text-lg leading-relaxed mb-8 max-w-lg">
                      {subject.extDescription}
                    </p>
                    <Link 
                      href={`/subject/${subject.id}`}
                      className="inline-flex items-center font-bold text-slate-700 hover:text-indigo-600 transition-colors"
                    >
                      Бүх томьёог үзэх <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </div>

                  {/* Formula Highlight */}
                  <div className="flex-1 w-full max-w-xl">
                    <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-shadow">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="h-px bg-slate-100 flex-1"></div>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Онцлох загвар</span>
                        <div className="h-px bg-slate-100 flex-1"></div>
                      </div>
                      
                      <div className="text-center mb-6">
                        <h4 className="text-lg font-bold text-slate-800">{subject.formulaTitle}</h4>
                      </div>
                      
                      <div className={`rounded-2xl ${subject.bgLight} border border-slate-100/50 p-6 sm:p-10 flex items-center justify-center`}>
                        <div className={`font-mono text-2xl sm:text-3xl font-bold tracking-tight ${subject.textLight}`}>
                          {subject.sampleFormula}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                </div>
              </div>
            );
          })}
        </section>
      </main>
      <Footer />
      <Chatbot />
    </>
  );
}
