import React, { useState, useEffect } from 'react';
import { AlertTriangle, Sparkles, Target, Brain, Zap, Eye } from 'lucide-react';

interface QuizAnswer {
  question: number;
  answer: string;
  value: string;
}

interface Question {
  id: number;
  title: string;
  insight: {
    sim: string;
    nao: string;
  };
}

const questions: Question[] = [
  {
    id: 1,
    title: "Você já percebeu que ele mudou com você, mesmo sem você ter feito nada errado?",
    insight: {
      sim: "💔 Mudanças repentinas de comportamento são um dos primeiros sinais de que algo está acontecendo...",
      nao: "💕 Que bom que vocês mantêm a mesma conexão! Isso é um sinal positivo no relacionamento."
    }
  },
  {
    id: 2,
    title: "Ultimamente, ele está mais frio, calado ou distante do que costumava ser?",
    insight: {
      sim: "❄️ O distanciamento emocional é uma forma de criar espaço para esconder segredos...",
      nao: "🔥 A proximidade emocional é fundamental. É ótimo que ele continue próximo de você."
    }
  },
  {
    id: 3,
    title: "Já aconteceu de você enviar mensagem e ele demorar a responder, mesmo estando online?",
    insight: {
      sim: "📱 Quando alguém está online mas não responde, geralmente está conversando com outra pessoa...",
      nao: "💬 Responsividade nas mensagens mostra respeito e interesse genuíno."
    }
  },
  {
    id: 4,
    title: "Você sente que algo está errado, mesmo que ele negue e diga que é \"coisa da sua cabeça\"?",
    insight: {
      sim: "🧠 Quando alguém te chama de 'louca' por desconfiar, geralmente é porque você está certa...",
      nao: "🤝 A confiança mútua é a base de um relacionamento saudável."
    }
  },
  {
    id: 5,
    title: "Às vezes você pensa em como era no começo… e sente falta de se sentir amada de verdade?",
    insight: {
      sim: "💭 A saudade do início é um sinal de que o amor verdadeiro foi substituído por algo falso...",
      nao: "💖 Manter o amor vivo ao longo do tempo é um presente raro e precioso."
    }
  },
  {
    id: 6,
    title: "Já se pegou imaginando se ele poderia estar escondendo algo de você?",
    insight: {
      sim: "🔍 Quando começamos a imaginar traições, é porque nosso subconsciente já captou os sinais...",
      nao: "🛡️ A transparência no relacionamento traz paz de espírito e segurança emocional."
    }
  },
  {
    id: 7,
    title: "Você tem guardado dúvidas que não consegue dividir nem com suas amigas?",
    insight: {
      sim: "🤐 Quando guardamos segredos sobre nossos relacionamentos, é porque sabemos que algo está errado...",
      nao: "👭 Poder compartilhar abertamente sobre seu relacionamento é sinal de que está tudo bem."
    }
  },
  {
    id: 8,
    title: "Já passou pela sua cabeça: \"Eu preciso descobrir o que está acontecendo antes de me machucar mais\"?",
    insight: {
      sim: "⚠️ Esse pensamento é o seu coração te protegendo. Ele sabe que você merece a verdade...",
      nao: "💪 Sentir-se segura no relacionamento é fundamental para o bem-estar emocional."
    }
  }
];

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showInsight, setShowInsight] = useState(false);
  const [currentInsight, setCurrentInsight] = useState('');
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [showFinalPreparation, setShowFinalPreparation] = useState(false);
  const [preparationProgress, setPreparationProgress] = useState(0);
  const [preparationStep, setPreparationStep] = useState(0);

  const preparationSteps = [
    { icon: Brain, text: "😰 Detectando sinais que você tentou ignorar...", color: "text-purple-400" },
    { icon: Target, text: "🚨 Identificando padrões de comportamento suspeitos...", color: "text-red-400" },
    { icon: Sparkles, text: "💔 Revelando a verdade que você precisa saber...", color: "text-rose-400" },
    { icon: Zap, text: "⚡ Preparando revelações que vão te chocar...", color: "text-yellow-400" }
  ];

  const handleAnswer = (answer: string, value: string) => {
    setSelectedAnswer(value);
    setCurrentInsight(questions[currentQuestion].insight[value as 'sim' | 'nao']);
    setShowInsight(true);
    setIsLoading(true);
    setLoadingProgress(0);

    const interval = setInterval(() => {
      setLoadingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          const newAnswer: QuizAnswer = {
            question: currentQuestion + 1,
            answer: answer,
            value: value
          };
          const newAnswers = [...answers, newAnswer];
          setAnswers(newAnswers);

          if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
            setSelectedAnswer(null);
            setShowInsight(false);
            setIsLoading(false);
            setLoadingProgress(0);
          } else {
            setShowFinalPreparation(true);
            setShowInsight(false);
            setIsLoading(false);
          }
          return 0;
        }
        return prev + 1.25;
      });
    }, 100);
  };

  useEffect(() => {
    if (showFinalPreparation) {
      const interval = setInterval(() => {
        setPreparationProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              setShowResult(true);
              setShowFinalPreparation(false);
            }, 500);
            return 100;
          }
          const newStep = Math.floor(prev / 25);
          if (newStep !== preparationStep && newStep < preparationSteps.length) {
            setPreparationStep(newStep);
          }
          return prev + 1.25;
        });
      }, 100);
      return () => clearInterval(interval);
    }
  }, [showFinalPreparation, preparationStep, preparationSteps.length]);

  const progressPercentage = ((currentQuestion + 1) / questions.length) * 100;

  if (showFinalPreparation) {
    const CurrentIcon = preparationSteps[preparationStep]?.icon || Brain;
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-red-900 to-black flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center">
          <div className="bg-black/90 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-red-800/50">
            <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-rose-400 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <CurrentIcon className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">
              🔍 Analisando Seus Sinais...
            </h2>
            <div className="mb-8">
              <p className={`text-xl font-semibold mb-2 ${preparationSteps[preparationStep]?.color || 'text-purple-400'}`}>
                {preparationSteps[preparationStep]?.text || 'Analisando...'}
              </p>
              <div className="mt-3">
                {preparationStep === 0 && (
                  <p className="text-gray-400 text-base italic">
                    "Cada resposta sua revela mais do que imagina..."
                  </p>
                )}
                {preparationStep === 1 && (
                  <p className="text-gray-400 text-base italic">
                    "Os padrões estão se formando... prepare-se..."
                  </p>
                )}
                {preparationStep === 2 && (
                  <p className="text-gray-400 text-base italic">
                    "A verdade está prestes a ser revelada..."
                  </p>
                )}
                {preparationStep === 3 && (
                  <p className="text-gray-400 text-base italic">
                    "Você não vai acreditar no que descobrimos..."
                  </p>
                )}
              </div>
            </div>
            <div className="space-y-3 mb-6">
              <div className="w-full bg-gray-800/50 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-purple-500 via-red-500 to-rose-400 h-3 rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${preparationProgress}%` }}
                ></div>
              </div>
              <p className="text-gray-400 text-lg font-medium">{Math.round(preparationProgress)}%</p>
            </div>
            <div className="grid grid-cols-4 gap-2 mb-6">
              {preparationSteps.map((step, index) => (
                <div
                  key={index}
                  className={`h-2 rounded-full transition-all duration-500 ${
                    index <= preparationStep
                      ? 'bg-gradient-to-r from-purple-500 to-rose-400'
                      : 'bg-gray-700'
                  }`}
                />
              ))}
            </div>
            <p className="text-gray-500 text-sm">
              🔒 Decodificando os sinais ocultos do seu relacionamento...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (showResult) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-red-900 to-black flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <div className="bg-black/90 backdrop-blur-sm rounded-2xl p-6 shadow-2xl border border-red-800/50">
            <div className="text-center mb-6">
              <div className="w-24 h-24 bg-gradient-to-r from-red-500 to-rose-400 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-red-500/50">
                <AlertTriangle className="w-10 h-10 text-white" />
              </div>
              <div className="bg-red-600/20 border-2 border-red-400 rounded-lg p-4 mb-4 animate-pulse">
                <h2 className="text-4xl font-bold text-red-300 mb-2 animate-pulse">🚨 ALERTA URGENTE! 🚨</h2>
                <p className="text-red-200 text-lg font-semibold">Os sinais estão mais claros do que você imagina...</p>
              </div>
            </div>
            <div className="space-y-6 mb-8">
              <h2 className="text-2xl font-bold text-red-300 mb-4 text-center">
                🚨 O que você vai ver agora pode mudar tudo
              </h2>
              <p className="text-gray-300 text-base mb-4 text-center">
                Com base no seu perfil, gravamos um vídeo revelador. Ele mostra:
              </p>
              <ul className="space-y-2 mb-6 text-gray-300">
                <li className="flex items-start space-x-2">
                  <span className="text-red-400 font-bold">🔎</span>
                  <span className="text-base">Os sinais sutis que precedem uma traição (e que quase ninguém percebe);</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-red-400 font-bold">🧠</span>
                  <span className="text-base">Como parar de ser manipulada emocionalmente sem perceber;</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-red-400 font-bold">💡</span>
                  <span className="text-base">O que fazer agora — antes que seja tarde demais.</span>
                </li>
              </ul>
              <div className="bg-red-900/30 border border-red-500/50 rounded-lg p-4 mb-6">
                <p className="text-red-300 font-bold text-base text-center">
                  ⚠️ <strong>Atenção:</strong> Este conteúdo é confidencial, exclusivo para quem respondeu ao teste. Pode sair do ar a qualquer momento.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-red-600 via-rose-500 to-red-600 rounded-2xl blur opacity-75 animate-pulse"></div>
              <button
                onClick={() => window.open('http://naturalvitastore.online/radar-da-verdade-revelado/', '_blank')}
                className="relative w-full bg-gradient-to-r from-red-600 via-rose-600 to-red-600 hover:from-red-700 hover:via-rose-700 hover:to-red-700 text-white font-black py-8 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-2xl shadow-red-500/50 border-2 border-yellow-400 animate-bounce"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-2xl animate-pulse"></div>
                <div className="relative flex flex-col items-center justify-center space-y-2">
                  <div className="flex items-center space-x-2">
                    <Eye className="w-8 h-8 animate-pulse text-yellow-300" />
                    <span className="text-yellow-300 text-lg font-black animate-pulse">🔥 URGENTE 🔥</span>
                    <Eye className="w-8 h-8 animate-pulse text-yellow-300" />
                  </div>
                  <span className="text-2xl font-black text-white leading-tight">
                    👁️ DESCOBRIR A VERDADE AGORA
                  </span>
                  <div className="bg-yellow-400 text-black px-4 py-1 rounded-full text-sm font-black animate-pulse">
                    ⚡ ACESSO LIMITADO ⚡
                  </div>
                </div>
              </button>
            </div>
            <p className="text-center text-gray-400 text-sm mt-4 font-medium">
              ⏰ Assista agora. Você vai entender o que está acontecendo — e o que fazer a partir de hoje.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-red-900 to-black flex flex-col">
      <div className="p-6 pb-4">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-white mb-2 leading-tight">
            🔍 Será que ele está escondendo algo de você?
          </h1>
          <p className="text-red-300 text-base font-medium">✨ Descubra os sinais que você pode estar ignorando...</p>
        </div>
        <div className="flex justify-between items-center mb-4">
          <span className="text-red-400 font-bold text-base">📝 Pergunta {currentQuestion + 1} de {questions.length}</span>
          <span className="text-rose-400 font-bold text-base">🎯 {Math.round(progressPercentage)}%</span>
        </div>
        <div className="w-full bg-gray-800/50 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-red-500 to-rose-400 h-3 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>
      <div className="flex-1 flex flex-col justify-center px-6">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-white mb-8 leading-tight">
            {questions[currentQuestion].title}
          </h2>
          {!showInsight && (
            <div className="space-y-4 max-w-xs mx-auto">
              <button
                onClick={() => handleAnswer('Sim', 'sim')}
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-bold py-5 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed text-xl"
              >
                ✅ SIM
              </button>
              <button
                onClick={() => handleAnswer('Não', 'nao')}
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-5 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed text-xl"
              >
                ❌ NÃO
              </button>
            </div>
          )}
          {showInsight && (
            <div className="max-w-md mx-auto">
              <div className="bg-black/50 backdrop-blur-sm rounded-lg p-4 mb-6 animate-fade-in">
                <p className="text-red-300 text-base italic font-medium">
                  {currentInsight}
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-gray-400 text-base font-medium">🧠 Analisando sua resposta...</p>
                <div className="w-full bg-gray-800/50 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-purple-500 to-rose-400 h-3 rounded-full transition-all duration-100 ease-out"
                    style={{ width: `${loadingProgress}%` }}
                  ></div>
                </div>
                <p className="text-gray-500 text-base font-medium">{Math.round(loadingProgress)}%</p>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="px-6 pb-6">
        <div className="text-center">
          <p className="text-gray-500 text-sm font-medium">
            🔒 Suas respostas são 100% confidenciais e seguras
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;