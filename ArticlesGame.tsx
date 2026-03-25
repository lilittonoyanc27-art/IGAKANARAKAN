import React, { useState } from 'react';
import { 
  BookOpen, 
  Gamepad2, 
  CheckCircle2, 
  XCircle, 
  RefreshCcw, 
  Trophy, 
  ArrowRight,
  Info,
  Layers,
  Users
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

interface ArticleQuiz {
  word: string;
  translation: string;
  correctArticle: 'el' | 'la' | 'los' | 'las';
  gender: 'masculino' | 'femenino';
  number: 'singular' | 'plural';
}

const QUIZ_DATA: ArticleQuiz[] = [
  { word: 'libro', translation: 'գիրք', correctArticle: 'el', gender: 'masculino', number: 'singular' },
  { word: 'mesa', translation: 'սեղան', correctArticle: 'la', gender: 'femenino', number: 'singular' },
  { word: 'libros', translation: 'գրքեր', correctArticle: 'los', gender: 'masculino', number: 'plural' },
  { word: 'mesas', translation: 'սեղաններ', correctArticle: 'las', gender: 'femenino', number: 'plural' },
  { word: 'chico', translation: 'տղա', correctArticle: 'el', gender: 'masculino', number: 'singular' },
  { word: 'chica', translation: 'աղջիկ', correctArticle: 'la', gender: 'femenino', number: 'singular' },
  { word: 'chicos', translation: 'տղաներ', correctArticle: 'los', gender: 'masculino', number: 'plural' },
  { word: 'chicas', translation: 'աղջիկներ', correctArticle: 'las', gender: 'femenino', number: 'plural' },
  { word: 'coche', translation: 'մեքենա', correctArticle: 'el', gender: 'masculino', number: 'singular' },
  { word: 'flor', translation: 'ծաղիկ', correctArticle: 'la', gender: 'femenino', number: 'singular' },
  { word: 'coches', translation: 'մեքենաներ', correctArticle: 'los', gender: 'masculino', number: 'plural' },
  { word: 'flores', translation: 'ծաղիկներ', correctArticle: 'las', gender: 'femenino', number: 'plural' },
  { word: 'sol', translation: 'արև', correctArticle: 'el', gender: 'masculino', number: 'singular' },
  { word: 'luna', translation: 'լուսին', correctArticle: 'la', gender: 'femenino', number: 'singular' },
  { word: 'soles', translation: 'արևներ', correctArticle: 'los', gender: 'masculino', number: 'plural' },
  { word: 'lunas', translation: 'լուսիններ', correctArticle: 'las', gender: 'femenino', number: 'plural' },
  { word: 'profesor', translation: 'ուսուցիչ', correctArticle: 'el', gender: 'masculino', number: 'singular' },
  { word: 'profesora', translation: 'ուսուցչուհի', correctArticle: 'la', gender: 'femenino', number: 'singular' },
  { word: 'profesores', translation: 'ուսուցիչներ', correctArticle: 'los', gender: 'masculino', number: 'plural' },
  { word: 'profesoras', translation: 'ուսուցչուհիներ', correctArticle: 'las', gender: 'femenino', number: 'plural' },
];

// --- Components ---

export default function ArticlesGame() {
  const [view, setView] = useState<'menu' | 'theory' | 'quiz' | 'result'>('menu');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  const current = QUIZ_DATA[currentIdx];

  const handleAnswer = (article: string) => {
    if (feedback) return;
    setSelected(article);
    if (article === current.correctArticle) {
      setFeedback('correct');
      setScore(s => s + 1);
    } else {
      setFeedback('wrong');
    }

    setTimeout(() => {
      if (currentIdx < QUIZ_DATA.length - 1) {
        setCurrentIdx(c => c + 1);
        setFeedback(null);
        setSelected(null);
      } else {
        setView('result');
      }
    }, 1200);
  };

  const restart = () => {
    setCurrentIdx(0);
    setScore(0);
    setFeedback(null);
    setSelected(null);
    setView('menu');
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] text-slate-900 font-sans selection:bg-indigo-100">
      
      {/* Decorative background */}
      <div className="fixed inset-0 pointer-events-none opacity-20 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(#4F46E5 0.5px, transparent 0.5px)', backgroundSize: '30px 30px' }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto p-4 md:p-8 min-h-screen flex flex-col">
        
        {/* Header */}
        <header className="flex justify-between items-center mb-12">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg transform rotate-3">
              <Layers className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tighter uppercase italic text-indigo-900">Artículos Definidos</h1>
              <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-[0.2em]">Gender & Number Master</p>
            </div>
          </div>
          {view === 'quiz' && (
            <div className="bg-white px-4 py-1 rounded-full border-2 border-indigo-100 font-black text-xs text-indigo-600 shadow-sm">
              {currentIdx + 1} / {QUIZ_DATA.length}
            </div>
          )}
        </header>

        <AnimatePresence mode="wait">
          {view === 'menu' && (
            <motion.div 
              key="menu"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="flex-1 flex flex-col items-center justify-center text-center space-y-12"
            >
              <div className="space-y-4">
                <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none text-indigo-900">
                  EL, LA <br />
                  <span className="text-indigo-500">LOS, LAS</span>
                </h2>
                <p className="text-xl font-medium text-slate-500 max-w-md mx-auto">
                  Սովորիր իսպաներենի որոշյալ հոդերը և գոյականների սեռն ու թիվը:
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 w-full max-w-md">
                <button 
                  onClick={() => setView('theory')}
                  className="flex-1 bg-white text-indigo-600 p-6 rounded-3xl font-black text-xl shadow-xl shadow-indigo-100 hover:translate-y-1 transition-all flex items-center justify-center gap-3 border-2 border-indigo-50"
                >
                  <BookOpen />
                  ՏԵՍՈՒԹՅՈՒՆ
                </button>
                <button 
                  onClick={() => setView('quiz')}
                  className="flex-1 bg-indigo-600 text-white p-6 rounded-3xl font-black text-xl shadow-xl shadow-indigo-200 hover:translate-y-1 transition-all flex items-center justify-center gap-3"
                >
                  <Gamepad2 />
                  ԽԱՂԱԼ
                </button>
              </div>
            </motion.div>
          )}

          {view === 'theory' && (
            <motion.div 
              key="theory"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="space-y-8"
            >
              <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-2xl border-4 border-indigo-50">
                <div className="flex items-center gap-4 mb-10">
                  <div className="p-3 bg-indigo-100 rounded-2xl text-indigo-600">
                    <BookOpen className="w-8 h-8" />
                  </div>
                  <h2 className="text-3xl font-black uppercase italic text-indigo-900 tracking-tighter">Տեսություն (Teoría)</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  {/* Masculine */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-3 text-indigo-600">
                      <Users className="w-5 h-5" />
                      <h3 className="font-black uppercase tracking-widest text-sm">Արական սեռ (Masculino)</h3>
                    </div>
                    <div className="space-y-4">
                      <div className="p-6 bg-indigo-50 rounded-3xl border-2 border-indigo-100">
                        <p className="text-xs font-bold text-indigo-400 uppercase mb-2">Եզակի (Singular)</p>
                        <p className="text-4xl font-black text-indigo-900">EL</p>
                        <p className="text-sm italic text-indigo-600 mt-2">Օրինակ՝ el libro (գիրքը)</p>
                      </div>
                      <div className="p-6 bg-indigo-50 rounded-3xl border-2 border-indigo-100">
                        <p className="text-xs font-bold text-indigo-400 uppercase mb-2">Հոգնակի (Plural)</p>
                        <p className="text-4xl font-black text-indigo-900">LOS</p>
                        <p className="text-sm italic text-indigo-600 mt-2">Օրինակ՝ los libros (գրքերը)</p>
                      </div>
                    </div>
                  </div>

                  {/* Feminine */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-3 text-pink-600">
                      <Users className="w-5 h-5" />
                      <h3 className="font-black uppercase tracking-widest text-sm">Իգական սեռ (Femenino)</h3>
                    </div>
                    <div className="space-y-4">
                      <div className="p-6 bg-pink-50 rounded-3xl border-2 border-pink-100">
                        <p className="text-xs font-bold text-pink-400 uppercase mb-2">Եզակի (Singular)</p>
                        <p className="text-4xl font-black text-pink-900">LA</p>
                        <p className="text-sm italic text-pink-600 mt-2">Օրինակ՝ la mesa (սեղանը)</p>
                      </div>
                      <div className="p-6 bg-pink-50 rounded-3xl border-2 border-pink-100">
                        <p className="text-xs font-bold text-pink-400 uppercase mb-2">Հոգնակի (Plural)</p>
                        <p className="text-4xl font-black text-pink-900">LAS</p>
                        <p className="text-sm italic text-pink-600 mt-2">Օրինակ՝ las mesas (սեղանները)</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-12 p-6 bg-slate-50 rounded-3xl border-2 border-slate-100">
                  <h4 className="font-black text-indigo-900 mb-2">Հիշե՛ք.</h4>
                  <ul className="text-sm text-slate-600 space-y-2 list-disc list-inside">
                    <li>Արական սեռի բառերը սովորաբար վերջանում են <span className="font-bold text-indigo-600">-o</span>-ով:</li>
                    <li>Իգական սեռի բառերը սովորաբար վերջանում են <span className="font-bold text-pink-600">-a</span>-ով:</li>
                    <li>Հոգնակի թիվը կազմվում է <span className="font-bold">-s</span> կամ <span className="font-bold">-es</span> ավելացնելով:</li>
                  </ul>
                </div>
              </div>

              <div className="flex justify-center">
                <button 
                  onClick={() => setView('quiz')}
                  className="bg-indigo-600 text-white px-12 py-5 rounded-full font-black text-2xl shadow-xl hover:scale-105 transition-transform flex items-center gap-4"
                >
                  ԱՆՑՆԵԼ ՎԱՐԺՈՒԹՅՈՒՆՆԵՐԻՆ
                  <ArrowRight />
                </button>
              </div>
            </motion.div>
          )}

          {view === 'quiz' && (
            <motion.div 
              key="quiz"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="flex-1 flex flex-col gap-8"
            >
              <div className="bg-white rounded-[50px] p-8 md:p-16 shadow-2xl border-8 border-indigo-50 relative overflow-hidden text-center">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                  <Layers className="w-48 h-48" />
                </div>

                <div className="space-y-12 relative z-10">
                  <div className="space-y-2">
                    <p className="text-indigo-400 font-black uppercase tracking-[0.3em] text-xs">Ընտրիր ճիշտ հոդը</p>
                    <h2 className="text-6xl md:text-8xl font-black tracking-tighter text-indigo-900 flex items-center justify-center gap-4">
                      <span className={`inline-block min-w-[120px] border-b-8 transition-all ${
                        feedback === 'correct' ? 'text-green-500 border-green-500' : 
                        feedback === 'wrong' ? 'text-red-500 border-red-500' : 'text-indigo-100 border-indigo-100'
                      }`}>
                        {selected || '___'}
                      </span>
                      {current.word}
                    </h2>
                    <p className="text-xl font-bold text-slate-400 italic">({current.translation})</p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {['el', 'la', 'los', 'las'].map((art) => (
                      <button
                        key={art}
                        disabled={feedback !== null}
                        onClick={() => handleAnswer(art)}
                        className={`p-6 rounded-3xl font-black text-3xl transition-all border-4 ${
                          selected === art
                            ? (feedback === 'correct' ? 'bg-green-500 border-green-400 text-white' : 'bg-red-500 border-red-400 text-white')
                            : 'bg-slate-50 border-slate-100 text-indigo-900 hover:border-indigo-200 hover:bg-white'
                        }`}
                      >
                        {art}
                      </button>
                    ))}
                  </div>

                  <AnimatePresence>
                    {feedback && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex items-center justify-center gap-3 font-black text-xl ${
                          feedback === 'correct' ? 'text-green-600' : 'text-red-600'
                        }`}
                      >
                        {feedback === 'correct' ? <CheckCircle2 /> : <XCircle />}
                        {feedback === 'correct' ? 'Ճիշտ է!' : 'Սխալ է!'}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'result' && (
            <motion.div 
              key="result"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex-1 flex flex-col items-center justify-center text-center space-y-12"
            >
              <div className="relative">
                <div className="w-48 h-48 bg-indigo-600 rounded-[40px] flex items-center justify-center shadow-2xl rotate-6">
                  <Trophy className="w-24 h-24 text-white" />
                </div>
                <motion.div 
                  animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute -top-6 -right-6 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg"
                >
                  <RefreshCcw className="text-indigo-600 w-8 h-8" />
                </motion.div>
              </div>

              <div className="space-y-4">
                <h2 className="text-6xl font-black tracking-tighter uppercase italic text-indigo-900">ԱՎԱՐՏ</h2>
                <p className="text-3xl font-bold text-slate-500">
                  Քո արդյունքը՝ <span className="text-indigo-600 text-5xl">{score}</span> / {QUIZ_DATA.length}
                </p>
                <p className="text-lg text-slate-400 max-w-sm mx-auto">
                  Դու հիանալի յուրացրեցիր իսպաներենի որոշյալ հոդերը:
                </p>
              </div>

              <button 
                onClick={restart}
                className="bg-indigo-600 text-white px-12 py-6 rounded-full font-black text-2xl shadow-xl shadow-indigo-200 hover:translate-y-1 transition-all flex items-center gap-4"
              >
                <RefreshCcw />
                ՓՈՐՁԵԼ ՆՈՐԻՑ
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <footer className="mt-auto py-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-indigo-50">
            <Info className="w-4 h-4 text-indigo-400" />
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Իսպաներենի ուսուցում • Artículos Definidos
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
