import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Check, Clock, Shield, Star, Users, Zap } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface OfferProps {
  email: string;
}

const Offer = ({ email }: OfferProps) => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 72,
    minutes: 0,
    seconds: 0
  });

  const [upsells, setUpsells] = useState({
    coaching: false,
    family: false
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const basePrice = 29.90;
  const coachingPrice = 49.00;
  const familyPrice = 29.90;
  
  const totalPrice = basePrice + 
    (upsells.coaching ? coachingPrice : 0) + 
    (upsells.family ? familyPrice : 0);

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in duration-500">
      {/* Countdown Timer */}
      <Card className="p-6 mb-8 bg-gradient-to-r from-danger/10 to-danger/5 border-danger/20">
        <div className="flex items-center justify-center gap-6 flex-wrap">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-danger" />
            <span className="font-semibold">Oferta termina em:</span>
          </div>
          <div className="flex items-center gap-2">
            {[
              { label: 'Horas', value: timeLeft.hours },
              { label: 'Min', value: timeLeft.minutes },
              { label: 'Seg', value: timeLeft.seconds }
            ].map((item, i) => (
              <div key={i}>
                <div className="bg-foreground text-background px-2 sm:px-4 py-2 rounded-lg font-mono text-xl sm:text-2xl font-bold min-w-[48px] sm:min-w-[60px] text-center">
                  {String(item.value).padStart(2, '0')}
                </div>
                <div className="text-xs text-center mt-1 text-muted-foreground">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left Column - Pricing */}
        <div className="space-y-6">
          <div className="text-center lg:text-left">
           <h1 className="text-4xl md:text-5xl font-bold mb-4 chameleon-text leading-tight">
  <span className="block">SlimFitPro</span>
  <span className="block">Disciplina que gera resultados reais</span>
</h1>

            <p className="text-xl text-muted-foreground">
              Missões diárias, treinos adaptados, +200 receitas. Um pagamento único para uma rotina que funciona.
            </p>
          </div>

          <Card className="p-6 border-2 border-primary/20">
            <div className="text-sm text-muted-foreground mb-4">
              Valor total se comprado separadamente:
            </div>
            <div className="space-y-2 mb-6">
              {[
                { item: '+200 Receitas por nutricionistas', price: 'R$ 49,90' },
                { item: 'Treinos personalizáveis', price: 'R$ 29,90' },
                { item: 'Acesso vitalício ao app', price: 'R$ 197,00' },
                { item: 'Relatórios e acompanhamento diário', price: 'R$ 49,90' },
                { item: 'Suporte + missões gamificadas', price: 'R$ 71,10' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-success" />
                    {item.item}
                  </span>
                  <span className="text-muted-foreground line-through">{item.price}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-4 mb-6">
              <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                <span>Total:</span>
                <span className="line-through">R$ 398,90</span>
              </div>
            </div>

            <div className="text-center py-6 bg-gradient-to-br from-success/10 to-success/5 rounded-xl border-2 border-success/20">
              <div className="inline-block px-4 py-1 bg-danger text-danger-foreground rounded-full text-sm font-semibold mb-3">
                VAGAS LIMITADAS
              </div>
              <div className="text-lg text-muted-foreground mb-2">
                Oferta de lançamento:
              </div>
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-success mb-2">
                R$ 29,90
              </div>
              <div className="text-sm text-muted-foreground">
                Pagamento único • Acesso vitalício
              </div>
            </div>
          </Card>

          {/* Upsells */}
          <Card className="p-6">
            <h3 className="font-bold text-lg mb-4">Potencialize seus resultados:</h3>
            <div className="space-y-4">
              <label className="flex items-start gap-3 p-4 rounded-lg border-2 border-border hover:border-primary/50 cursor-pointer transition-all">
                <Checkbox 
                  checked={upsells.coaching}
                  onCheckedChange={(checked) => setUpsells({...upsells, coaching: checked as boolean})}
                />
                <div className="flex-1">
                  <div className="font-semibold mb-1">Acompanhamento 1:1 (mensal)</div>
                  <div className="text-sm text-muted-foreground mb-2">
                    Suporte personalizado com nutricionista e personal trainer
                  </div>
                  <div className="font-bold text-primary">+R$ 49,00/mês</div>
                </div>
              </label>

              <label className="flex items-start gap-3 p-4 rounded-lg border-2 border-border hover:border-primary/50 cursor-pointer transition-all">
                <Checkbox 
                  checked={upsells.family}
                  onCheckedChange={(checked) => setUpsells({...upsells, family: checked as boolean})}
                />
                <div className="flex-1">
                  <div className="font-semibold mb-1">Plano Família (até 3 perfis)</div>
                  <div className="text-sm text-muted-foreground mb-2">
                    Compartilhe com família ou amigas
                  </div>
                  <div className="font-bold text-primary">+R$ 29,90</div>
                </div>
              </label>
            </div>
          </Card>

        {/* CTA Clean Premium */}
<Card className="p-6 md:p-8 rounded-xl border border-border bg-white shadow-sm">

  <div className="flex items-center justify-between mb-6">
    <span className="text-base sm:text-lg font-medium text-foreground/80">
      Total
    </span>

    <span
      className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-green-400 via-emerald-500 to-lime-400 bg-clip-text text-transparent animate-[gradientShift_4s_ease_infinite]"
    >
      R$ {totalPrice.toFixed(2).replace('.', ',')}
    </span>
  </div>

  <Button
    className="w-full bg-foreground text-background font-semibold text-lg md:text-xl py-5 md:py-6 rounded-lg shadow hover:opacity-90 transition-all duration-200"
    onClick={() => {
      window.location.href = "https://pay.kirvano.com/5aa76f19-eecf-452d-8379-d51f695884ca";
    }}
  >
    Eu quero o SlimFitPro
  </Button>

  <div className="text-center text-xs sm:text-sm text-muted-foreground mt-4">
    Parcelamento em até <strong>2x</strong> disponível
  </div>
</Card>



         {/* Guarantee */}
<Card className="p-6 bg-primary/5 border-primary/30 rounded-2xl shadow-md card-elevated">
  <div className="flex items-start gap-4">

    {/* Selo REAL */}
    <div className="flex-shrink-0">
      <img
        src="/images/garantia.jpg"
        alt="Selo de Garantia"
        className="w-16 h-16 object-contain drop-shadow-md"
      />
    </div>

    <div>
      <h3 className="font-bold text-lg mb-1 text-primary">
        Garantia de Execução Premium
      </h3>

      <p className="text-sm text-muted-foreground leading-relaxed">
        Complete todas as missões do primeiro mês e, se não notar melhorias no seu
        nível de energia e nos seus hábitos (sem envolver peso), devolvemos
        <strong> 100% do valor</strong>.  
        <br />
        <span className="text-xs opacity-70">
          *Necessário ter provas como logs, fotos e registro das missões concluídas.
        </span>
      </p>
    </div>
  </div>
</Card>
        </div>

        {/* Right Column - Social Proof & FAQ */}
        <div className="space-y-6">
          {/* Justification */}
          <Card className="p-6">
            <h3 className="font-bold text-xl mb-4">Por que esse preço?</h3>
            <p className="text-muted-foreground mb-4">
              Sem enrolação: juntamos tudo o que funciona: conteúdo de especialistas, tecnologia de comportamento, missões práticas e entregamos por um único pagamento de lançamento.
            </p>
            <p className="text-muted-foreground">
              Nosso objetivo é te ajudar a criar disciplina. <strong className="text-foreground">Se você não colocar em prática, não adianta.</strong> Mas se executar, em 30 dias terá ganhos reais em energia, rotina e autocuidado.
            </p>
          </Card>

          {/* Social Proof */}
          <div>
            <h3 className="font-bold text-xl mb-4">O que nossas usuárias dizem:</h3>
            <div className="space-y-4">
              {[
                {
                  name: "Mariana, 34",
                  text: "Eu não acreditava em apps, mas o SlimFitPro foi diferente. As missões me ensinaram disciplina e meu corpo e energia mudaram.",
                  stars: 5
                },
                {
                  name: "Ana, 28",
                  text: "Nada de dietas malucas. Só tarefas diárias que eu consigo fazer. Em 2 meses, minha relação com comida mudou.",
                  stars: 5
                },
                {
                  name: "Juliana, 41",
                  text: "Finalmente um app que não me deixa enganar a mim mesma. As provas reais me mantêm honesta e os resultados vieram.",
                  stars: 5
                }
              ].map((testimonial, i) => (
                <Card key={i} className="p-4">
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(testimonial.stars)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">"{testimonial.text}"</p>
                  <p className="text-xs font-semibold">— {testimonial.name}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* Features List */}
          <Card className="p-6 bg-gradient-to-br from-primary/5 to-primary/10">
            <h3 className="font-bold text-lg mb-4">O que você vai ter acesso:</h3>
            <div className="space-y-3">
              {[
                { icon: Zap, text: "Missões diárias curtas — 15–40 minutos" },
                { icon: Users, text: "+200 receitas criadas por nutricionistas" },
                { icon: Zap, text: "Treinos adaptados ao seu nível e rotina" },
                { icon: Users, text: "Relatórios de progresso reais (sem números mágicos)" },
                { icon: Star, text: "Recompensas por consistência — para manter a motivação" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-sm">{item.text}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* FAQ */}
          <Card className="p-6">
            <h3 className="font-bold text-xl mb-4">Perguntas frequentes</h3>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-left">
                  Funciona com minha rotina corrida?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Sim. Nossas missões são modulares e adaptáveis. Você escolhe treinos de 15, 20, 30 ou 45 minutos conforme sua disponibilidade. Receitas rápidas também disponíveis.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="text-left">
                  Posso burlar as missões?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Não gerará recompensas; o app exige prova. Você pode tentar, mas o sistema de pontos e medalhas só funciona com execução real. É para o seu próprio bem.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger className="text-left">
                  É promessa de emagrecimento rápido?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Não. É promessa de rotina saudável e suporte — o resto depende de execução. Resultados variam de pessoa para pessoa, mas consistência sempre traz mudanças.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4">
                <AccordionTrigger className="text-left">
                  Como funciona o reembolso?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Devolução total se: (1) Você completar 100% das missões do mês 1 e enviar todas as provas; (2) E, mesmo assim, provar que não teve aumento de bem-estar/energia. Reembolso em até 14 dias úteis após análise.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-5">
                <AccordionTrigger className="text-left">
                  Preciso de equipamentos?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  A maioria dos treinos pode ser feita em casa com peso corporal. Alguns podem usar itens simples como garrafas de água ou toalhas. Nada caro ou complicado.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Card>

          {/* Security Badges */}
          <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Shield className="w-4 h-4" />
              <span>Pagamento Seguro</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1">
              <Check className="w-4 h-4" />
              <span>SSL Certificado</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Offer;
