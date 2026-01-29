import React, { useState, useEffect, useRef } from 'react';
import { quizQuestions } from './data/questions';
import { AudioPlayer } from './components/AudioPlayer';
import { GameState } from './types';

function App() {
  const [gameState, setGameState] = useState<GameState>(GameState.START);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const currentQuestion = quizQuestions[currentQuestionIndex];
  const totalQuestions = quizQuestions.length;
  const progress = ((currentQuestionIndex) / totalQuestions) * 100;

  useEffect(() => {
    if (gameState === GameState.PLAYING && !hasSubmitted) {
      inputRef.current?.focus();
    }
  }, [gameState, currentQuestionIndex, hasSubmitted]);

  const startGame = () => {
    setGameState(GameState.PLAYING);
    setCurrentQuestionIndex(0);
    setScore(0);
    setUserAnswer('');
    setFeedback(null);
    setHasSubmitted(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserAnswer(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userAnswer.trim()) return;

    const isCorrect = userAnswer.trim().replace(/\s+/g, '') === currentQuestion.answer.replace(/\s+/g, '');
    
    if (isCorrect) {
      setScore(prev => prev + 1);
      setFeedback('correct');
    } else {
      setFeedback('incorrect');
    }
    setHasSubmitted(true);
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setUserAnswer('');
      setFeedback(null);
      setHasSubmitted(false);
    } else {
      setGameState(GameState.FINISHED);
    }
  };

  const handleRestart = () => {
    startGame();
  };

  if (gameState === GameState.START) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden p-8 text-center">
          <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
             <span className="text-4xl">🇹🇭</span>
          </div>
          <h1 className="text-3xl font-bold text-slate-800 mb-2">태국어 외래어 퀴즈</h1>
          <p className="text-slate-600 mb-8">
            원어민(AI)의 발음을 듣고 <br/>해당하는 단어의 뜻(한국어)을 맞혀보세요!
          </p>
          <div className="space-y-4">
            <div className="bg-indigo-50 p-4 rounded-lg text-sm text-indigo-700">
              총 <strong>{totalQuestions}</strong> 문제
            </div>
          </div>
          <button
            onClick={startGame}
            className="mt-8 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition-all transform hover:scale-[1.02] shadow-md"
          >
            퀴즈 시작하기
          </button>
        </div>
      </div>
    );
  }

  if (gameState === GameState.FINISHED) {
    const percentage = Math.round((score / totalQuestions) * 100);
    let message = '';
    if (percentage === 100) message = "완벽해요! 태국어 마스터시네요! 🎉";
    else if (percentage >= 80) message = "훌륭해요! 아주 잘하셨어요! 👏";
    else if (percentage >= 50) message = "잘했어요! 조금만 더 연습해봐요. 💪";
    else message = "화이팅! 다시 도전해보세요. 🌱";

    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden p-8 text-center">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">퀴즈 결과</h2>
          
          <div className="relative w-32 h-32 mx-auto mb-6 flex items-center justify-center">
             <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  className="text-gray-200"
                  strokeWidth="8"
                  fill="none"
                  stroke="currentColor"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  className="text-indigo-600 transition-all duration-1000 ease-out"
                  strokeWidth="8"
                  strokeDasharray={351.86}
                  strokeDashoffset={351.86 - (351.86 * percentage) / 100}
                  strokeLinecap="round"
                  fill="none"
                  stroke="currentColor"
                />
             </svg>
             <span className="absolute text-3xl font-bold text-slate-800">{score}/{totalQuestions}</span>
          </div>

          <p className="text-lg font-medium text-slate-700 mb-2">{message}</p>
          
          <button
            onClick={handleRestart}
            className="mt-8 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition-colors shadow-md"
          >
            다시 하기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center py-8 px-4">
      {/* Header / Progress */}
      <div className="w-full max-w-md mb-6">
        <div className="flex justify-between items-end mb-2">
          <span className="text-slate-500 font-medium">Question {currentQuestionIndex + 1}</span>
          <span className="text-indigo-600 font-bold">{currentQuestionIndex + 1} / {totalQuestions}</span>
        </div>
        <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-indigo-500 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Card */}
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8 flex flex-col items-center relative">
        <div className="absolute top-4 right-4 bg-slate-100 text-slate-500 text-xs px-2 py-1 rounded">
          Q{currentQuestion.id}
        </div>

        {/* Audio Section */}
        <div className="mb-8 mt-2">
           <AudioPlayer text={currentQuestion.thai} autoPlay={false} />
        </div>

        {/* Hint (Thai Word) - hidden initially or shown? Prompt implies listening, but usually quizzes show the word too or just audio.
            Based on "Q1. 🔊 발음을 듣고 뜻을 한글로 쓰세요 คำศัพท์: เคาน์เตอร์", it seems the word IS visible. 
            So I will display it.
        */}
        <div className="mb-8 text-center">
            <p className="text-sm text-slate-400 mb-2">THAI WORD</p>
            <h2 className="text-4xl font-bold text-slate-800 thai-font">{currentQuestion.thai}</h2>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="w-full space-y-4">
          <div>
            <label htmlFor="answer" className="block text-sm font-medium text-slate-600 mb-1">
              한국어 뜻
            </label>
            <input
              ref={inputRef}
              type="text"
              id="answer"
              autoComplete="off"
              value={userAnswer}
              onChange={handleInputChange}
              disabled={hasSubmitted}
              placeholder="정답을 입력하세요"
              className={`
                w-full px-4 py-3 rounded-xl border-2 outline-none transition-all text-lg text-center
                ${hasSubmitted 
                  ? feedback === 'correct' 
                    ? 'border-green-500 bg-green-50 text-green-900' 
                    : 'border-red-500 bg-red-50 text-red-900'
                  : 'border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100'
                }
              `}
            />
          </div>

          {!hasSubmitted ? (
            <button
              type="submit"
              disabled={!userAnswer.trim()}
              className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition-all"
            >
              정답 확인
            </button>
          ) : (
            <div className="animate-fade-in-up">
              <div className={`text-center mb-4 p-3 rounded-lg ${feedback === 'correct' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {feedback === 'correct' ? (
                  <span className="font-bold flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    정답입니다!
                  </span>
                ) : (
                  <div>
                    <span className="font-bold flex items-center justify-center gap-2 mb-1">
                       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                       오답입니다
                    </span>
                    <span className="block text-sm">정답: <strong>{currentQuestion.answer}</strong></span>
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
              >
                {currentQuestionIndex < totalQuestions - 1 ? '다음 문제' : '결과 보기'}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default App;