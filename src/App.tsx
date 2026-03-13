import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  Trophy, 
  User, 
  GraduationCap, 
  BarChart3, 
  RefreshCcw,
  Volume2,
  VolumeX,
  Info
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { QUIZ_DATA, Question } from './data/quizData';
import LatexRenderer from './components/LatexRenderer';

// Audio helpers
const playSound = (type: 'correct' | 'incorrect') => {
  const audio = new Audio(
    type === 'correct' 
      ? 'https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3' 
      : 'https://assets.mixkit.co/active_storage/sfx/2003/2003-preview.mp3'
  );
  audio.volume = 0.3;
  audio.play().catch(() => {}); // Ignore errors if browser blocks autoplay
};

export default function App() {
  const [step, setStep] = useState<'login' | 'quiz' | 'result' | 'stats'>('login');
  const [student, setStudent] = useState({ name: '', className: '8.1' });
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [stats, setStats] = useState<any>(null);

  const currentQuestion = QUIZ_DATA[currentQuestionIndex];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (student.name.trim()) {
      setStep('quiz');
    }
  };

  const handleAnswer = (answer: any) => {
    const isCorrect = checkCorrectness(currentQuestion, answer);
    
    setAnswers({
      ...answers,
      [currentQuestion.id]: answer
    });

    if (soundEnabled) {
      playSound(isCorrect ? 'correct' : 'incorrect');
    }

    setShowExplanation(true);
  };

  const checkCorrectness = (q: Question, ans: any): boolean => {
    if (q.type === 'mcq') return ans === q.correctAnswer;
    if (q.type === 'short') return ans.trim().toLowerCase() === q.correctAnswer.toLowerCase();
    if (q.type === 'tf') {
      if (!ans) return false;
      return Object.values(ans).every((v, i) => v === q.subQuestions[i].correct);
    }
    return false;
  };

  const nextQuestion = () => {
    setShowExplanation(false);
    if (currentQuestionIndex < QUIZ_DATA.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      finishQuiz();
    }
  };

  const calculateScore = () => {
    let score = 0;
    QUIZ_DATA.forEach(q => {
      const ans = answers[q.id];
      if (ans === undefined) return;
      if (q.type === 'mcq' && ans === q.correctAnswer) score += 1;
      if (q.type === 'short' && ans.trim().toLowerCase() === q.correctAnswer.toLowerCase()) score += 1;
      if (q.type === 'tf') {
        const correctCount = q.subQuestions.filter((sq, i) => ans[i] === sq.correct).length;
        score += correctCount / q.subQuestions.length;
      }
    });
    return parseFloat(score.toFixed(2));
  };

  const finishQuiz = async () => {
    const score = calculateScore();
    setStep('result');
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 }
    });

    // Save to backend
    try {
      await fetch('/api/results', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: student.name,
          className: student.className,
          score,
          total: QUIZ_DATA.length
        })
      });
    } catch (e) {
      console.error("Failed to save result", e);
    }
  };

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/stats');
      const data = await res.json();
      setStats(data);
      setStep('stats');
    } catch (e) {
      console.error(e);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setAnswers({});
    setShowExplanation(false);
    setStep('login');
  };

  return (
    <div className="min-h-screen bg-[#F5F5F0] text-[#141414] font-sans selection:bg-emerald-200">
      {/* Header */}
      <header className="border-b border-[#141414]/10 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#141414] rounded-xl flex items-center justify-center text-white">
              <BarChart3 size={20} />
            </div>
            <h1 className="font-bold text-xl tracking-tight">MathQuiz Master</h1>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="p-2 hover:bg-black/5 rounded-full transition-colors"
            >
              {soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
            </button>
            {step !== 'login' && (
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-full text-sm font-medium border border-emerald-100">
                <User size={14} />
                {student.name} ({student.className})
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {step === 'login' && (
            <motion.div
              key="login"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-md mx-auto bg-white p-8 rounded-3xl shadow-xl shadow-black/5 border border-black/5"
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-2">Chào mừng bạn!</h2>
                <p className="text-black/60">Nhập thông tin để bắt đầu bài trắc nghiệm Toán học.</p>
              </div>
              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2 ml-1">Họ và tên</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-black/40" size={18} />
                    <input
                      required
                      type="text"
                      className="w-full pl-12 pr-4 py-3.5 bg-[#F5F5F0] border-none rounded-2xl focus:ring-2 focus:ring-[#141414] transition-all outline-none"
                      placeholder="Nguyễn Văn A"
                      value={student.name}
                      onChange={e => setStudent({ ...student, name: e.target.value })}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 ml-1">Lớp</label>
                  <div className="relative">
                    <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 text-black/40" size={18} />
                    <select
                      className="w-full pl-12 pr-4 py-3.5 bg-[#F5F5F0] border-none rounded-2xl focus:ring-2 focus:ring-[#141414] transition-all outline-none appearance-none"
                      value={student.className}
                      onChange={e => setStudent({ ...student, className: e.target.value })}
                    >
                      {Array.from({ length: 10 }, (_, i) => `8.${i + 1}`).map(c => (
                        <option key={c} value={c}>Lớp {c}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-[#141414] text-white rounded-2xl font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-black/20"
                >
                  Bắt đầu ngay
                </button>
              </form>
              <button
                onClick={fetchStats}
                className="w-full mt-4 py-3 text-black/60 font-medium hover:text-black transition-colors flex items-center justify-center gap-2"
              >
                <BarChart3 size={18} />
                Xem thống kê lớp học
              </button>
            </motion.div>
          )}

          {step === 'quiz' && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              {/* Progress */}
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-black/5 flex items-center gap-4">
                <div className="flex-1 h-2 bg-[#F5F5F0] rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-[#141414]"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentQuestionIndex + 1) / QUIZ_DATA.length) * 100}%` }}
                  />
                </div>
                <span className="text-sm font-bold whitespace-nowrap">
                  Câu {currentQuestionIndex + 1} / {QUIZ_DATA.length}
                </span>
              </div>

              {/* Question Card */}
              <div className="bg-white p-8 rounded-3xl shadow-xl shadow-black/5 border border-black/5 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-[#141414]" />
                
                <div className="mb-8">
                  <span className="inline-block px-3 py-1 bg-black/5 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                    {currentQuestion.type === 'mcq' ? 'Trắc nghiệm' : currentQuestion.type === 'tf' ? 'Đúng / Sai' : 'Trả lời ngắn'}
                  </span>
                  <LatexRenderer text={currentQuestion.question} className="text-xl font-medium leading-relaxed" />
                </div>

                {currentQuestion.svg && (
                  <div className="mb-8 p-6 bg-[#F5F5F0] rounded-2xl flex justify-center border border-black/5">
                    <div dangerouslySetInnerHTML={{ __html: currentQuestion.svg }} className="text-[#141414]" />
                  </div>
                )}

                {/* Interaction Area */}
                <div className="space-y-4">
                  {currentQuestion.type === 'mcq' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {currentQuestion.options.map((opt, idx) => {
                        const isSelected = answers[currentQuestion.id] === idx;
                        const isCorrect = idx === currentQuestion.correctAnswer;
                        const isDisabled = showExplanation;

                        return (
                          <button
                            key={idx}
                            disabled={isDisabled}
                            onClick={() => handleAnswer(idx)}
                            className={`
                              p-5 text-left rounded-2xl border-2 transition-all flex items-center justify-between group
                              ${isSelected 
                                ? (isCorrect ? 'border-emerald-500 bg-emerald-50' : 'border-red-500 bg-red-50') 
                                : (showExplanation && isCorrect ? 'border-emerald-500 bg-emerald-50' : 'border-black/5 hover:border-black/20 bg-white')}
                              ${isDisabled ? 'cursor-default' : 'hover:scale-[1.01] active:scale-[0.99]'}
                            `}
                          >
                            <div className="flex items-center gap-4">
                              <span className={`
                                w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm
                                ${isSelected 
                                  ? (isCorrect ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white') 
                                  : (showExplanation && isCorrect ? 'bg-emerald-500 text-white' : 'bg-black/5 group-hover:bg-black/10')}
                              `}>
                                {String.fromCharCode(65 + idx)}
                              </span>
                              <LatexRenderer text={opt} className="font-medium" />
                            </div>
                            {showExplanation && isCorrect && <CheckCircle2 className="text-emerald-500 shrink-0" size={20} />}
                            {showExplanation && isSelected && !isCorrect && <XCircle className="text-red-500 shrink-0" size={20} />}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {currentQuestion.type === 'tf' && (
                    <div className="space-y-6">
                      {currentQuestion.subQuestions.map((sq, idx) => {
                        const currentTFAnswers = answers[currentQuestion.id] || {};
                        const userChoice = currentTFAnswers[idx];

                        return (
                          <div key={sq.id} className="p-4 bg-[#F5F5F0] rounded-2xl border border-black/5">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                              <LatexRenderer text={sq.text} className="font-medium flex-1" />
                              <div className="flex gap-2">
                                {[true, false].map(val => (
                                  <button
                                    key={val.toString()}
                                    disabled={showExplanation}
                                    onClick={() => {
                                      const newAns = { ...currentTFAnswers, [idx]: val };
                                      if (Object.keys(newAns).length === currentQuestion.subQuestions.length) {
                                        handleAnswer(newAns);
                                      } else {
                                        setAnswers({ ...answers, [currentQuestion.id]: newAns });
                                      }
                                    }}
                                    className={`
                                      px-4 py-2 rounded-xl text-sm font-bold transition-all border-2
                                      ${currentTFAnswers[idx] === val 
                                        ? (showExplanation 
                                            ? (val === sq.correct ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-red-500 border-red-500 text-white')
                                            : 'bg-[#141414] border-[#141414] text-white')
                                        : (showExplanation && val === sq.correct ? 'border-emerald-500 text-emerald-600' : 'bg-white border-black/10 hover:border-black/30')}
                                    `}
                                  >
                                    {val ? 'Đúng' : 'Sai'}
                                  </button>
                                ))}
                              </div>
                            </div>
                            {showExplanation && (
                              <motion.div 
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                className="mt-3 pt-3 border-t border-black/5 text-sm text-black/60 flex items-start gap-2"
                              >
                                <Info size={16} className="shrink-0 mt-0.5" />
                                <LatexRenderer text={sq.explanation} />
                              </motion.div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {currentQuestion.type === 'short' && (
                    <div className="space-y-4">
                      <div className="relative">
                        <input
                          disabled={showExplanation}
                          type="text"
                          className={`
                            w-full p-5 bg-[#F5F5F0] border-2 rounded-2xl outline-none transition-all font-bold text-lg
                            ${showExplanation 
                              ? (answers[currentQuestion.id].trim().toLowerCase() === currentQuestion.correctAnswer.toLowerCase() ? 'border-emerald-500 bg-emerald-50' : 'border-red-500 bg-red-50')
                              : 'border-black/5 focus:border-[#141414]'}
                          `}
                          placeholder="Nhập câu trả lời của bạn..."
                          onKeyDown={e => {
                            if (e.key === 'Enter' && !showExplanation) {
                              handleAnswer((e.target as HTMLInputElement).value);
                            }
                          }}
                        />
                        {!showExplanation && (
                          <button 
                            onClick={(e) => {
                              const input = (e.currentTarget.previousSibling as HTMLInputElement);
                              handleAnswer(input.value);
                            }}
                            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-[#141414] text-white rounded-xl hover:scale-105 transition-transform"
                          >
                            <ChevronRight size={20} />
                          </button>
                        )}
                      </div>
                      {showExplanation && (
                        <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl text-emerald-800 font-medium">
                          Đáp án đúng: <span className="font-bold">{currentQuestion.correctAnswer}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Explanation Box */}
                <AnimatePresence>
                  {showExplanation && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-8 p-6 bg-blue-50 border border-blue-100 rounded-2xl"
                    >
                      <div className="flex items-center gap-2 text-blue-800 font-bold mb-2">
                        <Info size={18} />
                        Giải thích chi tiết
                      </div>
                      <LatexRenderer text={currentQuestion.explanation} className="text-blue-900/80 leading-relaxed" />
                      <button
                        onClick={nextQuestion}
                        className="mt-6 w-full py-3 bg-blue-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors"
                      >
                        {currentQuestionIndex === QUIZ_DATA.length - 1 ? 'Xem kết quả' : 'Câu tiếp theo'}
                        <ChevronRight size={18} />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {step === 'result' && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-8"
            >
              <div className="bg-white p-12 rounded-[3rem] shadow-2xl shadow-black/10 border border-black/5 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-400 via-blue-500 to-purple-500" />
                
                <div className="w-24 h-24 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Trophy size={48} />
                </div>
                
                <h2 className="text-4xl font-black mb-2">Tuyệt vời, {student.name}!</h2>
                <p className="text-black/60 text-lg mb-8">Bạn đã hoàn thành bài trắc nghiệm.</p>
                
                <div className="grid grid-cols-2 gap-6 mb-10">
                  <div className="p-6 bg-[#F5F5F0] rounded-3xl">
                    <div className="text-4xl font-black text-[#141414] mb-1">{calculateScore()}</div>
                    <div className="text-sm font-bold text-black/40 uppercase tracking-widest">Điểm số</div>
                  </div>
                  <div className="p-6 bg-[#F5F5F0] rounded-3xl">
                    <div className="text-4xl font-black text-[#141414] mb-1">{QUIZ_DATA.length}</div>
                    <div className="text-sm font-bold text-black/40 uppercase tracking-widest">Tổng câu</div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={resetQuiz}
                    className="flex-1 py-4 bg-[#141414] text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] transition-all"
                  >
                    <RefreshCcw size={20} />
                    Làm lại bài tập
                  </button>
                  <button
                    onClick={fetchStats}
                    className="flex-1 py-4 bg-white border-2 border-black/10 text-black rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-black/5 transition-all"
                  >
                    <BarChart3 size={20} />
                    Bảng xếp hạng
                  </button>
                </div>
              </div>

              {/* Detailed Review */}
              <div className="text-left space-y-6">
                <h3 className="text-2xl font-bold px-4">Xem lại đáp án</h3>
                {QUIZ_DATA.map((q, idx) => {
                  const ans = answers[q.id];
                  const isCorrect = checkCorrectness(q, ans);
                  return (
                    <div key={q.id} className="bg-white p-6 rounded-3xl border border-black/5 shadow-sm">
                      <div className="flex items-start gap-4">
                        <div className={`
                          w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-white
                          ${isCorrect ? 'bg-emerald-500' : 'bg-red-500'}
                        `}>
                          {isCorrect ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                        </div>
                        <div className="space-y-3">
                          <div className="font-bold">Câu {idx + 1}</div>
                          <LatexRenderer text={q.question} className="text-black/80" />
                          <div className="p-4 bg-[#F5F5F0] rounded-xl text-sm italic">
                            <div className="font-bold text-black/40 mb-1 uppercase text-[10px] tracking-widest">Giải thích</div>
                            <LatexRenderer text={q.explanation} />
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {step === 'stats' && (
            <motion.div
              key="stats"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold">Thống kê học tập</h2>
                <button 
                  onClick={() => setStep('login')}
                  className="px-4 py-2 bg-black/5 hover:bg-black/10 rounded-xl font-bold text-sm transition-colors"
                >
                  Quay lại
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Class Stats */}
                <div className="bg-white p-8 rounded-3xl shadow-xl shadow-black/5 border border-black/5">
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <GraduationCap className="text-blue-500" />
                    Điểm trung bình theo lớp
                  </h3>
                  <div className="space-y-4">
                    {stats?.stats.map((s: any) => (
                      <div key={s.student_class} className="flex items-center gap-4">
                        <div className="w-16 font-bold text-black/40">Lớp {s.student_class}</div>
                        <div className="flex-1 h-8 bg-[#F5F5F0] rounded-lg overflow-hidden relative">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${(s.avg_score / QUIZ_DATA.length) * 100}%` }}
                            className="h-full bg-blue-500/20 border-r-2 border-blue-500"
                          />
                          <div className="absolute inset-0 flex items-center px-3 text-sm font-bold">
                            {s.avg_score.toFixed(1)} / {QUIZ_DATA.length}
                          </div>
                        </div>
                        <div className="text-xs font-bold text-black/30">{s.count} HS</div>
                      </div>
                    ))}
                    {(!stats?.stats || stats.stats.length === 0) && (
                      <div className="text-center py-8 text-black/40 font-medium">Chưa có dữ liệu thống kê.</div>
                    )}
                  </div>
                </div>

                {/* Recent Results */}
                <div className="bg-white p-8 rounded-3xl shadow-xl shadow-black/5 border border-black/5">
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <RefreshCcw className="text-emerald-500" />
                    Hoạt động gần đây
                  </h3>
                  <div className="space-y-3">
                    {stats?.recent.map((r: any) => (
                      <div key={r.id} className="flex items-center justify-between p-3 bg-[#F5F5F0] rounded-xl">
                        <div>
                          <div className="font-bold text-sm">{r.student_name}</div>
                          <div className="text-[10px] text-black/40 font-bold uppercase">Lớp {r.student_class}</div>
                        </div>
                        <div className="text-lg font-black text-emerald-600">
                          {r.score}
                        </div>
                      </div>
                    ))}
                    {(!stats?.recent || stats.recent.length === 0) && (
                      <div className="text-center py-8 text-black/40 font-medium">Chưa có học sinh nào tham gia.</div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="max-w-4xl mx-auto px-6 py-12 border-t border-black/5 text-center">
        <p className="text-sm font-bold text-black/20 uppercase tracking-[0.2em]">
          &copy; 2026 MathQuiz Master &bull; Designed for Education
        </p>
      </footer>
    </div>
  );
}
