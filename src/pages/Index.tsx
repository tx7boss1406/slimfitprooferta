import { useState } from "react";
import Quiz from "@/components/Quiz";
import PhoneSimulator from "@/components/PhoneSimulator";
import Offer from "@/components/Offer";

const Index = () => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [quizResult, setQuizResult] = useState("");

  const handleQuizComplete = (userEmail: string, result: string) => {
    setEmail(userEmail);
    setQuizResult(result);
    setStep(2);
  };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-muted z-50">
        <div 
          className="h-full bg-primary transition-all duration-500"
          style={{ width: `${(step / 3) * 100}%` }}
        />
      </div>

      {/* Header */}
      <header className="py-6 px-4 border-b border-border">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
              S
            </div>
            <span className="font-bold text-xl">SlimFitPro</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="hidden sm:inline">Etapa {step} de 3</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-8 px-4">
        {step === 1 && (
          <Quiz onComplete={handleQuizComplete} />
        )}
        
        {step === 2 && (
          <PhoneSimulator 
            email={email}
            quizResult={quizResult}
            onContinue={() => setStep(3)} 
          />
        )}
        
        {step === 3 && (
          <Offer email={email} />
        )}
      </main>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border mt-16">
        <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
          <p>© 2024 SlimFitPro. Todos os direitos reservados.</p>
          <p className="mt-2">Desenvolvido com base em estudos sobre comportamento e emagrecimento saudável.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
