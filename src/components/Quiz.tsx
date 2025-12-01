import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle2 } from "lucide-react";

interface QuizProps {
  onComplete: (email: string, result: string) => void;
}

const questions = [
  {
    id: 1,
    question: "Com que frequência você começa uma nova dieta/rotina e para antes de 30 dias?",
    options: [
      { text: "Nunca consigo chegar a 30 dias", feedback: "Sem julgamento — vamos mudar isso com missões diárias pequenas." },
      { text: "Às vezes começo e abandono entre 2–4 semanas", feedback: "Entendemos. O segredo está em passos menores e acompanhamento." },
      { text: "Consigo manter por 1–3 meses, depois perco o ritmo", feedback: "Você tem potencial! Falta um sistema que mantenha a motivação." },
      { text: "Consistência é meu ponto forte", feedback: "Incrível! Você só precisa das ferramentas certas para otimizar." }
    ]
  },
  {
    id: 2,
    question: "Se você tivesse que escolher, qual motivo realmente te impede de seguir uma rotina hoje?",
    options: [
      { text: "Falta de tempo/agenda lotada", feedback: "Nossas missões levam 15-40 min. Cabe na sua rotina." },
      { text: "Falta de motivação e resultados imediatos", feedback: "Gamificação e recompensas vão te manter engajada." },
      { text: "Informação demais e confusão (não sei o que fazer)", feedback: "Vamos simplificar: uma missão clara por vez." },
      { text: "Falta de apoio e cobrança diária", feedback: "É exatamente o que o SlimFitPro oferece." }
    ]
  },
  {
    id: 3,
    question: "Quando bate aquela vontade de 'burlar', o que você faz?",
    options: [
      { text: "Pulo a missão mas marco como concluída só pra 'fechar'", feedback: "Honestidade é o primeiro passo. Aqui você terá provas reais." },
      { text: "Tento compensar depois com um treino extra", feedback: "Compensar é válido, mas consistência é melhor." },
      { text: "Falo comigo mesma e volto ao plano no dia seguinte", feedback: "Ótimo autoconhecimento! Vamos reforçar isso." },
      { text: "Tenho regras claras e sigo mesmo sem vontade", feedback: "Disciplina de alto nível! Você vai se destacar." }
    ]
  },
  {
    id: 4,
    question: "Quantas vezes por semana você consegue reservar 20–40 minutos reais para treinar?",
    options: [
      { text: "0–1 vez (quase nunca)", feedback: "Vamos começar devagar. Pequenas vitórias diárias." },
      { text: "2–3 vezes (consigo quando dá)", feedback: "Você já tem uma base. Vamos estruturar melhor." },
      { text: "3–4 vezes (me esforço para encaixar)", feedback: "Muito bom! Com o app, fica ainda mais fácil manter." },
      { text: "5+ vezes (faço da rotina uma prioridade)", feedback: "Você é exemplo de disciplina! Vamos otimizar seus resultados." }
    ]
  },
  {
    id: 5,
    question: "Qual alternativa soa mais cansativa pra você?",
    options: [
      { text: "Passar fome para 'ver resultados' rápido", feedback: "Nunca vamos pedir isso. Alimentação saudável e sustentável." },
      { text: "Tomar remédios/manipulados para emagrecer", feedback: "Sem atalhos perigosos. Só ciência e consistência." },
      { text: "Seguir planos genéricos que não respeitam minha rotina", feedback: "Nosso app se adapta a você, não o contrário." },
      { text: "Não ter orientação diária e ficar perdida", feedback: "Você terá acompanhamento diário. Nunca mais ficará perdida." }
    ]
  },
  {
    id: 6,
    question: "Se você pudesse garantir uma coisa com disciplina por 30 dias, qual seria?",
    options: [
      { text: "Perder peso rápido, custe o que custar", feedback: "Vamos focar em saúde sustentável, não em soluções rápidas." },
      { text: "Sentir mais energia e menos inchaço", feedback: "Perfeito! Esse é um objetivo realista e alcançável." },
      { text: "Criar uma rotina que eu consiga manter pra vida", feedback: "Esse é o verdadeiro segredo. Vamos construir isso juntas." },
      { text: "Aprender a disciplina de forma prática", feedback: "A disciplina é um músculo. Vamos treiná-la diariamente." }
    ]
  },
  {
    id: 7,
    question: "Você aceita uma regra simples do SlimFitPro?",
    options: [
      { text: "Sim: missão feita = execução real (checagens e provas)", feedback: "Perfeito! Você está pronta para resultados reais." },
      { text: "Não: prefiro 'marcar como concluída' e seguir engano", feedback: "Entendemos, mas isso não gera mudança. Que tal tentar de verdade?" },
      { text: "Depende do tipo de missão", feedback: "Todas as missões têm propósito claro. Vamos te mostrar." },
      { text: "Quero tentar, mas tenho medo de não conseguir", feedback: "O medo é normal. Vamos começar pequeno e crescer juntas." }
    ]
  }
];

const Quiz = ({ onComplete }: QuizProps) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [userEmail, setUserEmail] = useState("");

  const handleOptionSelect = (optionIndex: number) => {
    setSelectedOption(optionIndex);
    setShowFeedback(true);
  };

  const handleNext = () => {
    if (selectedOption !== null) {
      const newAnswers = [...answers, selectedOption];
      setAnswers(newAnswers);
      
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedOption(null);
        setShowFeedback(false);
      } else {
        setShowEmailForm(true);
      }
    }
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userEmail) {
      const result = calculateResult();
      onComplete(userEmail, result);
    }
  };

  const calculateResult = () => {
    const score = answers.reduce((acc, curr) => acc + curr, 0);
    if (score < 7) return "Iniciante – precisa de estrutura diária";
    if (score < 14) return "Intermediária – com potencial de crescimento";
    return "Disciplinada – só falta personalização";
  };

  if (showEmailForm) {
    const result = calculateResult();
    return (
      <div className="max-w-2xl mx-auto animate-in fade-in duration-500">
<Card className="p-4 sm:p-6 md:p-8 bg-pink-100 border-none shadow-xl">

          <div className="text-center mb-8">
            <div className="w-20 h-20 mx-auto mb-4 bg-success/10 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10 text-success" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Quiz completo!</h2>
            <p className="text-lg text-muted-foreground">
              Quase lá — para ver seu resultado completo e desbloquear a simulação real do app, coloque seu melhor e-mail.
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Prometemos usar só para isso.
            </p>
          </div>

          <form onSubmit={handleEmailSubmit} className="space-y-4">
            <div>
              <Label htmlFor="email">Seu melhor e-mail</Label>
              <Input
                id="email"
                type="email"
                placeholder="seu@email.com"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                required
                className="mt-2"
              />
            </div>
            <Button type="submit" className="w-full btn-primary text-lg py-6">
              Quero meu resultado + simulação
            </Button>
          </form>

          <div className="mt-6 p-4 bg-muted/50 rounded-lg">
            <p className="text-sm font-semibold mb-2">Prévia do seu resultado:</p>
            <p className="text-sm text-muted-foreground">
              <strong>{result}</strong> — Você está cansada de começar e parar. Com tarefas curtas, acompanhamento diário e recompensas que realmente funcionam, você tem CHANCE real de criar disciplina.
            </p>
          </div>
        </Card>
      </div>
    );
  }

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="max-w-3xl mx-auto animate-in fade-in duration-500">
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 chameleon-text">
          Faça o teste: descubra se você tem o que é preciso para mudar de vez
        </h1>
        <p className="text-xl text-muted-foreground mb-2">
          (é rápido e honesto)
        </p>
        <p className="text-lg text-foreground">
          Responda 7 perguntas verdadeiras. Nada de promessas vazias — só clareza. Em 60s você vai saber onde está e o que precisa.
        </p>
      </div>

      {/* Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2 text-sm text-muted-foreground">
          <span>Pergunta {currentQuestion + 1} de {questions.length}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <Card className="p-4 sm:p-6 md:p-8 card-elevated bg-card">
        <h2 className="text-2xl font-bold mb-6">{question.question}</h2>
        
        <div className="space-y-3">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleOptionSelect(index)}
              disabled={showFeedback}
              className={`w-full p-3 sm:p-4 text-left rounded-xl border-2 transition-all duration-200 ${
                selectedOption === index
                  ? 'border-primary bg-primary/5'
                  : 'border-border hover:border-primary/50 hover:bg-muted/50'
              } ${showFeedback && selectedOption !== index ? 'opacity-50' : ''}`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                  selectedOption === index ? 'border-primary bg-primary' : 'border-muted-foreground'
                }`}>
                  {selectedOption === index && (
                    <CheckCircle2 className="w-4 h-4 text-primary-foreground" />
                  )}
                </div>
                <span className="font-medium">{option.text}</span>
              </div>
            </button>
          ))}
        </div>

        {showFeedback && selectedOption !== null && (
          <div className="mt-6 p-4 bg-primary/10 border border-primary/20 rounded-lg animate-in slide-in-from-top duration-300">
            <p className="text-sm font-medium text-primary">
              {question.options[selectedOption].feedback}
            </p>
          </div>
        )}

        {selectedOption !== null && (
          <Button 
            onClick={handleNext}
            className="w-full mt-6 btn-primary text-lg py-6"
          >
            {currentQuestion < questions.length - 1 ? 'Próxima pergunta' : 'Ver resultado'}
          </Button>
        )}
      </Card>
    </div>
  );
};

export default Quiz;
