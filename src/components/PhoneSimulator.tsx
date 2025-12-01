import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Home,
  Target,
  BookOpen,
  TrendingUp,
  Gift,
  CheckCircle2,
  Clock,
  Flame,
  Camera,
  Droplet,
  StretchHorizontal,
  Sparkles,
  AlertCircle
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface PhoneSimulatorProps {
  email: string;
  quizResult: string;
  onContinue: () => void;
}

const PhoneSimulator = ({ email, quizResult, onContinue }: PhoneSimulatorProps) => {
  const [activeTab, setActiveTab] = useState("home");
  const [completedMissions, setCompletedMissions] = useState<string[]>([]);
  const [showAntiCheat, setShowAntiCheat] = useState(false);
  const [points, setPoints] = useState(0);

  const userName = email.split("@")[0];

  const handleCompleteMission = (missionId: string, requiresProof: boolean) => {
    if (requiresProof) {
      setShowAntiCheat(true);
      setTimeout(() => setShowAntiCheat(false), 3000);
    } else {
      setCompletedMissions([...completedMissions, missionId]);
      setPoints(points + 50);
    }
  };

  const tabs = [
    { id: "home", icon: Home, label: "Início" },
    { id: "missions", icon: Target, label: "Missões" },
    { id: "recipes", icon: BookOpen, label: "Receitas" },
    { id: "progress", icon: TrendingUp, label: "Progresso" },
    { id: "rewards", icon: Gift, label: "Recompensas" }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8">

      {/* HEADER PREMIUM */}
<div
  className="
    relative text-center mb-16 py-10
    animate-in fade-in duration-500
  "
>
  {/* FUNDO GRADIENTE SUAVE */}
  <div className="
    absolute inset-0 -z-10
    bg-gradient-to-b from-primary/20 via-pink-200/20 to-transparent
    opacity-60 blur-2xl
  " />

  {/* LINHA DECORATIVA SUPERIOR */}
  <div className="w-20 h-1 mx-auto mb-5 rounded-full bg-gradient-to-r from-primary to-pink-500 opacity-80" />

  {/* TÍTULO */}
  <h1
    className="
      text-4xl md:text-5xl font-extrabold mb-4
      bg-gradient-to-r from-primary via-pink-500 to-purple-600
      bg-clip-text text-transparent
      drop-shadow-[0_3px_8px_rgba(0,0,0,0.15)]
      animate-[pulse_3s_ease-in-out_infinite]
    "
  >
    Experimente o SlimFitPro
  </h1>

  {/* SUBTÍTULO */}
  <p
    className="
      text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto
      leading-relaxed opacity-90
    "
  >
    Um app criado para gerar disciplina real — toque, navegue e sinta como será sua evolução diária.
  </p>

  {/* LINHA DECORATIVA INFERIOR */}
  <div className="w-16 h-1 mx-auto mt-6 rounded-full bg-gradient-to-r from-purple-600 to-pink-400 opacity-80" />
</div>


      {/* GRID */}
      <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 items-start">

        {/* CELULAR */}
        <div className="flex justify-center w-full lg:sticky lg:top-0 lg:self-start">
          <div className="relative w-[360px]">

            {/* MOLDURA IPHONE MODERNA */}
            <div
              className="
                relative w-full aspect-[360/780]
                rounded-[3rem]
                p-[10px]
                shadow-2xl
                bg-gradient-to-br
                from-[#dfe6f1]
                via-[#f5f7fa]
                to-[#d8e0ec]
                border border-white/40
                overflow-hidden
              "
              style={{
                boxShadow:
                  "0 20px 60px rgba(0,0,0,0.25), inset 0 0 20px rgba(255,255,255,0.6)",
              }}
            >

              {/* REALCE VIDRO */}
              <div className="absolute inset-0 pointer-events-none z-[2]">
                <div
                  className="
                    absolute top-0 left-0 w-full h-1/3
                    bg-gradient-to-b from-white/40 to-transparent
                  "
                />
              </div>

              {/* DINAMIC ISLAND */}
              <div className="absolute top-5 left-1/2 -translate-x-1/2 w-36 h-9 bg-black/90 rounded-3xl z-20 shadow-md" />

              {/* TELA INTERNA */}
<div
  className="
    relative w-full h-full 
    rounded-[2.4rem] 
    overflow-hidden 
    flex flex-col 
    z-10 
    backdrop-blur-xl
  "
  style={{
    background:
      "linear-gradient(140deg, #ffeef7 0%, #ffd6e8 20%, #eecbff 45%, #ffe6c9 70%, #ffffff 100%)",
    backgroundSize: "300% 300%",
    animation: "shift 11s ease-in-out infinite",
  }}
>





                {/* STATUS BAR */}
                <div className="h-12 bg-primary/5 flex items-center justify-between px-6 text-xs">
                  <span className="font-medium">9:41</span>
                  <div className="flex items-center gap-1">
                    <div className="w-4 h-4 bg-primary/20 rounded-full" />
                    <div className="w-4 h-4 bg-primary/20 rounded-full" />
                    <div className="w-4 h-4 bg-primary/20 rounded-full" />
                  </div>
                </div>

                {/* CONTEÚDO SCROLL */}
                <div className="flex-1 overflow-y-auto p-4">

                  {/* HOME */}
{activeTab === "home" && (
  <div className="space-y-6 animate-in fade-in duration-300">

    {/* HEADER DE BOAS-VINDAS */}
    <div className="text-center py-6">
      <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-pink-500 bg-clip-text text-transparent">
        Olá, {userName}! 👋
      </h2>
      <p className="text-sm text-muted-foreground">
        Vamos evoluir mais um nível hoje?
      </p>
    </div>


   {/* BLOCO PREMIUM — PROGRESSO DIÁRIO */}
<Card
  className="
    p-6 rounded-2xl shadow-xl
    bg-gradient-to-br from-primary/30 via-pink-200/40 to-white
    relative overflow-hidden
  "
>

  {/* EFEITO DE BRILHO SUTIL */}
  <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent opacity-40 pointer-events-none" />

  <div className="relative z-10">

    {/* TÍTULO + PORCENTAGEM */}
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-base font-bold tracking-tight text-primary">
      Avanço de hoje
      </h3>

      <motion.span
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="text-sm font-bold text-primary"
      >
        {75}%
      </motion.span>
    </div>

    {/* PROGRESS BAR PREMIUM */}
    <div className="h-4 bg-white/40 rounded-full overflow-hidden shadow-inner mb-3">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: "75%" }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="
          h-full 
          bg-gradient-to-r from-primary to-pink-500
          rounded-full shadow-md
        "
      />
    </div>

    {/* MISSÕES DO DIA */}
    <div className="flex items-center gap-2 text-xs font-medium text-primary">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="flex items-center gap-1"
      >
        <Flame className="w-4 h-4 text-primary drop-shadow" />
        <span>3 de 4 missões concluídas</span>
      </motion.div>
    </div>

  </div>
</Card>

    {/* BLOCO PREMIUM — AÇÃO + ESTATÍSTICAS */}
<Card className="mt-4 p-6 rounded-2xl shadow-xl bg-white/90 backdrop-blur-md relative overflow-hidden">

  {/* Glow de fundo */}
  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-pink-100/20 to-transparent opacity-40 pointer-events-none" />

  <div className="relative z-10">

    {/* Badges / streak */}
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center gap-2">
        <span className="px-3 py-1 text-[10px] font-semibold rounded-full bg-primary/10 text-primary">
          🔥 7 dias seguidos
        </span>
      </div>

      <span className="px-3 py-1 text-[10px] font-semibold rounded-full bg-yellow-200 text-yellow-800 shadow-sm">
        ⭐ XP Boost ativo
      </span>
    </div>

    {/* BOTÃO PREMIUM */}
    <Button
      onClick={() => setActiveTab("missions")}
      className="
        w-full py-4 text-base font-semibold rounded-xl shadow-lg
        bg-gradient-to-r from-primary to-pink-500 text-white
        hover:brightness-110 transition-all
      "
    >
      Iniciar treino de 20 min
    </Button>

    {/* MINI BARRA DE ENERGIA */}
    <div className="mt-4">
      <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
        <span>Energia do dia</span>
        <span>87%</span>
      </div>

      <div className="h-3 bg-black/10 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "87%" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-full bg-gradient-to-r from-primary to-pink-500 rounded-full"
        />
      </div>
    </div>

    {/* ESTATÍSTICAS VISUAIS */}
    <div className="grid grid-cols-3 gap-3 mt-5">

      {/* Dias */}
      <Card className="p-4 text-center bg-white/70 backdrop-blur-md shadow-sm rounded-xl">
        <Flame className="w-5 h-5 mx-auto text-primary mb-1" />
        <div className="text-xl font-bold text-primary">12</div>
        <div className="text-[11px] text-muted-foreground">Dias</div>
      </Card>

      {/* Pontos */}
      <Card className="p-4 text-center bg-white/70 backdrop-blur-md shadow-sm rounded-xl">
        <Sparkles className="w-5 h-5 mx-auto text-primary mb-1" />
        <div className="text-xl font-bold text-primary">{points}</div>
        <div className="text-[11px] text-muted-foreground">Pontos</div>
      </Card>

      {/* Meta */}
      <Card className="p-4 text-center bg-white/70 backdrop-blur-md shadow-sm rounded-xl">
        <TrendingUp className="w-5 h-5 mx-auto text-primary mb-1" />
        <div className="text-xl font-bold text-primary">87%</div>
        <div className="text-[11px] text-muted-foreground">Meta</div>
      </Card>

    </div>
  </div>
</Card>



    {/* SEÇÃO: MISSÕES EM DESTAQUE */}
<div>
  <h3 className="text-lg font-bold mb-2">Missões recomendadas 🔥</h3>

  <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
    {[
      {
        img: "/images/treino.jpg",
        title: "Treino rápido",
        desc: "10 minutos de alta intensidade",
      },
      {
        img: "/images/agua.jpg",
        title: "Hidratação",
        desc: "Beba 500ml agora",
      },
      {
        img: "/images/alongamento.jpg",
        title: "Alongamento",
        desc: "3 min de relaxamento",
      }
    ].map((m, i) => (
      <Card
        key={i}
        className="min-w-[160px] rounded-2xl shadow-md overflow-hidden relative"
      >
        {/* IMAGEM DE FUNDO */}
        <div className="h-36 w-36 sm:h-40 sm:w-40 md:h-44 md:w-44 overflow-hidden">
          <img
            src={m.img}
            alt={m.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* SOBREPOSIÇÃO GRADIENTE */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-2xl"></div>

        {/* INFORMAÇÕES */}
        <div className="absolute bottom-3 left-3 text-white">
          <h4 className="font-semibold">{m.title}</h4>
          <p className="text-xs opacity-90">{m.desc}</p>
        </div>
      </Card>
    ))}
  </div>
</div>



    {/* SEÇÃO: RECEITAS DO DIA */}
<div>
  <h3 className="text-lg font-bold mb-2">Receitas do dia 🍽️</h3>

  <div className="space-y-3">
    {[
      {
        img: "/images/torta.jpg",
        title: "Torta de Banana Fit",
      },
      {
        img: "/images/arroz.jpg",
        title: "Arroz com Legumes",
      },
      {
        img: "/images/almondegas.jpg",
        title: "Almôndegas Proteicas ao Molho Caseiro ",
      },
    ].map((recipe, i) => (
      <Card key={i} className="p-3 flex items-center gap-4 rounded-xl shadow-sm">
        
        {/* IMAGEM PEQUENA */}
        <div className="w-14 h-14 rounded-xl bg-muted overflow-hidden shadow-sm">
          <img
            src={recipe.img}
            alt={recipe.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* TEXTO */}
        <div className="flex-1">
          <h4 className="font-semibold text-sm">{recipe.title}</h4>
          <p className="text-xs text-muted-foreground">Toque para ver mais</p>
        </div>

      </Card>
    ))}
  </div>
</div>

   {/* SEÇÃO: CONQUISTAS DA SEMANA */}
<div>
  <h3 className="text-lg font-bold mb-2">Conquistas da semana ✨</h3>

  <Card className="p-4 rounded-xl shadow-md bg-gradient-to-br from-primary/10 to-white border border-primary/20">

    {/* Lista de conquistas */}
    <div className="space-y-3 mb-5">
      <div className="flex items-center gap-3">
        <CheckCircle2 className="text-primary w-5 h-5" />
        <p className="text-sm font-medium">Completou {completedMissions.length} missões 🎯</p>
      </div>

      <div className="flex items-center gap-3">
        <Flame className="text-orange-500 w-5 h-5" />
        <p className="text-sm font-medium">Treino seguido por 3 dias 🔥</p>
      </div>

      <div className="flex items-center gap-3">
        <Droplet className="text-blue-500 w-5 h-5" />
        <p className="text-sm font-medium">Manteve a hidratação 5 dias 💧</p>
      </div>
    </div>

    {/* Meta da semana */}
    <h4 className="text-sm font-semibold mb-2">Meta da semana</h4>

    <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
      <div
        className="h-full bg-primary rounded-full transition-all"
        style={{ width: `${(completedMissions.length / 7) * 100}%` }}
      />
    </div>

    <p className="text-xs text-muted-foreground mt-2 text-center">
      {7 - completedMissions.length > 0
        ? `Faltam ${7 - completedMissions.length} missões para completar sua meta!`
        : "Meta semanal concluída! 💜🔥"}
    </p>
  </Card>
</div>
  </div>
)}


                  {/* MISSÕES */}
{activeTab === "missions" && (
  <div className="space-y-5 animate-in fade-in duration-300">
    <h2 className="text-2xl font-bold mb-2">Missões de Hoje</h2>
    <p className="text-sm text-muted-foreground mb-4">
      Complete tarefas, ganhe XP e evolua diariamente.
    </p>

    {[
      {
        id: "hiit",
        title: "Treino HIIT 20min",
        time: "20 min",
        points: 100,
        progress: 80,
        color: "from-orange-400 to-red-500",
        icon: Flame,
        requiresProof: true,
      },
      {
        id: "bowl",
        title: "Receita: Bowl nutritivo",
        time: "30 min",
        points: 50,
        progress: 40,
        color: "from-green-400 to-emerald-500",
        icon: BookOpen,
        requiresProof: true,
      },
      {
        id: "water",
        title: "Hidratação: 2L hoje",
        time: "O dia todo",
        points: 30,
        progress: 60,
        color: "from-blue-400 to-sky-500",
        icon: CheckCircle2,
        requiresProof: false,
      },
    ].map((mission) => {
      const completed = completedMissions.includes(mission.id);

      return (
        <Card
          key={mission.id}
          className={`
            p-4 rounded-2xl shadow-xl border-none overflow-hidden relative
            backdrop-blur-xl bg-white/70
            ${completed ? "ring-2 ring-success/60" : ""}
          `}
        >
          {/* GRADIENTE */}
          <div
            className={`
              absolute inset-0 opacity-30 bg-gradient-to-br ${mission.color}
            `}
          />

          <div className="relative flex items-start gap-4 z-10">

            {/* ÍCONE */}
            <div
              className={`
                w-12 h-12 rounded-xl flex items-center justify-center
                bg-white/30 backdrop-blur-md shadow-md
                ${completed ? "border border-success" : ""}
              `}
            >
              <mission.icon
                className={`w-6 h-6 ${
                  completed ? "text-success" : "text-primary"
                }`}
              />
            </div>

            {/* TEXTO */}
            <div className="flex-1">
              <h3 className="font-bold text-base">{mission.title}</h3>

              <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {mission.time}
                </span>
                <span className="flex items-center gap-1">
                  <Gift className="w-3 h-3" /> {mission.points} pts
                </span>
              </div>

              {/* BARRA DE PROGRESSO */}
              {!completed && (
                <div className="mt-3">
                  <div className="h-2 bg-black/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary transition-all duration-700"
                      style={{ width: `${mission.progress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* BOTÕES (Enviar prova / Marcar + Detalhes) */}
              {!completed && (
                <div className="flex gap-2 mt-3">

                  {/* Botão principal */}
                  <Button
                    size="sm"
                    className="flex-1 btn-primary"
                    onClick={() =>
                      handleCompleteMission(mission.id, mission.requiresProof)
                    }
                  >
                    {mission.requiresProof ? (
                      <span className="flex items-center gap-1">
                        <Camera className="w-3 h-3" /> Enviar prova
                      </span>
                    ) : (
                      "Marcar como feito"
                    )}
                  </Button>

                  {/* NOVO BOTÃO: DETALHES */}
                  <Button
                    size="sm"
                    variant="secondary"
                    className="flex-1 bg-white/40 backdrop-blur-md border"
                    onClick={() => console.log("detalhes da missão:", mission.id)}
                  >
                    Detalhes
                  </Button>

                </div>
              )}

              {/* COMPLETO */}
              {completed && (
                <div className="flex items-center gap-2 text-xs text-success mt-3">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Missão concluída! +{mission.points} pontos</span>
                </div>
              )}
            </div>
          </div>
        </Card>
      );
    })}

    {showAntiCheat && (
      <Card className="p-4 bg-danger/10 border-danger animate-in slide-in-from-top duration-300">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-danger flex-shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-semibold text-danger mb-1">Anti-cheat ativado</p>
            <p className="text-xs text-muted-foreground">
              Missões com prova garantem justiça no sistema. Continue no foco!
            </p>
          </div>
        </div>
      </Card>
    )}
  </div>
)}

            
     {/* RECEITAS */}
{activeTab === "recipes" && (
  <div className="space-y-4 animate-in fade-in duration-300">
    <h2 className="text-xl font-bold mb-4">Receitas</h2>

    {[
      {
        img: "/images/panqueca.jpg",
        title: "Panqueca Fit com Banana",
        time: "25 min",
        kcal: "300 kcal",
      },
      {
        img: "/images/lasanha.jpg",
        title: "Lasanha de Berinjela",
        time: "45 min",
        kcal: "280 kcal",
      },
      {
        img: "/images/frango.jpg",
        title: "Frango com Legumes",
        time: "30 min",
        kcal: "380 kcal",
      },
    ].map((recipe, index) => (
      <Card
        key={index}
        className="overflow-hidden border-none shadow-md bg-white/90"
      >
        {/* IMAGEM */}
        <div className="h-40 w-full overflow-hidden">
          <img
            src={recipe.img}
            alt={recipe.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* INFORMAÇÕES */}
        <div className="p-4">
          <h3 className="font-semibold text-base mb-1">{recipe.title}</h3>

          <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
            <span>{recipe.time}</span>
            <span>•</span>
            <span>{recipe.kcal}</span>
          </div>

          <Button className="w-full btn-primary text-xs py-2">
            Ver receita completa
          </Button>
        </div>
      </Card>
    ))}
  </div>
)}

                 {/* PROGRESS */}
{activeTab === "progress" && (
  <div className="space-y-4 animate-in fade-in duration-300">
    <h2 className="text-xl font-bold mb-4">Seu Progresso</h2>

    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {/* LEFT: Weekly Bars */}
      <div className="md:col-span-2 space-y-4">
        <Card className="p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">Consistência Semanal</h3>
            <div className="text-xs text-muted-foreground">Últimos 7 dias</div>
          </div>

          {/* Bars chart */}
          <div className="flex items-end gap-3 h-36">
            {([65, 80, 70, 90, 75, 60, 85] as number[]).map((value, i) => {
              const labels = ["D", "S", "T", "Q", "Q", "S", "S"];
              // normalized height for visual (min 10% so tiny bars visible)
              const height = Math.max(10, value);
              const isToday = i === new Date().getDay() - 1 || false; // best-effort highlight
              return (
                <div key={i} className="flex-1 flex flex-col items-center">
                  <div
                    className={`
                      w-full rounded-t-lg transition-all duration-500
                      ${isToday ? "bg-gradient-to-t from-primary to-indigo-400" : "bg-primary/40"}
                    `}
                    style={{ height: `${height}%`, minHeight: "6px" }}
                  />
                  <span className="mt-2 text-xs text-muted-foreground">{labels[i]}</span>
                </div>
              );
            })}
          </div>

          {/* summary row */}
          <div className="flex items-center justify-between mt-4 text-sm text-muted-foreground">
            <div>Melhor dia: <strong className="text-foreground">Q (90%)</strong></div>
            <div>Média semanal: <strong className="text-foreground">75%</strong></div>
          </div>
        </Card>

        {/* Activity Feed / Highlights */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-3 bg-gradient-to-br from-primary/5 to-primary/10">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Flame className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-sm font-semibold">Missões completadas</div>
                <div className="text-xs text-muted-foreground">{completedMissions.length} esta semana</div>
              </div>
            </div>
          </Card>

          <Card className="p-3 bg-gradient-to-br from-success/5 to-success/10">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-success" />
              </div>
              <div>
                <div className="text-sm font-semibold">Consistência</div>
                <div className="text-xs text-muted-foreground">Meta atingida em <strong className="text-foreground">3/7</strong> dias</div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* RIGHT: Donut + Goals */}
      <div className="flex flex-col gap-4">
        <Card className="p-4 flex flex-col items-center">
          <div className="flex items-center gap-4">
            {/* Simple SVG Donut using points to compute percentage */}
            <svg viewBox="0 0 36 36" className="w-28 h-28">
              <defs>
                <linearGradient id="g1" x1="0" x2="1">
                  <stop offset="0%" stopColor="#7C3AED" />
                  <stop offset="100%" stopColor="#06B6D4" />
                </linearGradient>
              </defs>
              {/* background circle */}
              <circle cx="18" cy="18" r="15" fill="none" stroke="#11182722" strokeWidth="6" />
              {/* foreground arc */}
              {(() => {
                const weeklyPercent = Math.round( (75 / 100) * 100 ); // replace with real calc if available
                const dash = `${(weeklyPercent / 100) * 94} 100`;
                return (
                  <circle
                    cx="18"
                    cy="18"
                    r="15"
                    fill="none"
                    stroke="url(#g1)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={dash}
                    strokeDashoffset="0"
                    transform="rotate(-90 18 18)"
                  />
                );
              })()}
              <text x="18" y="20.5" textAnchor="middle" className="text-sm" style={{ fontSize: 8, fill: "#fff" }}>
                75%
              </text>
            </svg>

            <div>
              <div className="text-sm font-semibold">Meta diária</div>
              <div className="text-xs text-muted-foreground">Você está em <strong className="text-foreground">75%</strong> da meta</div>
            </div>
          </div>

          <div className="mt-4 w-full">
            <div className="h-3 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-primary" style={{ width: "75%" }} />
            </div>
            <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
              <span>0</span>
              <span>100</span>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">Medalhas</h3>
            <div className="text-xs text-muted-foreground">Conquistas</div>
          </div>

          <div className="flex items-center gap-3">
            {[1,2,3].map((m) => (
              <div key={m} className="flex flex-col items-center gap-1">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-yellow-300 to-orange-400 flex items-center justify-center shadow-md">
                  <Gift className="w-6 h-6 text-white" />
                </div>
                <div className="text-xs text-muted-foreground">Nível {m}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  </div>
)}

                 {/* REWARDS */}
{activeTab === "rewards" && (
  <div className="space-y-6 animate-in fade-in duration-300">

    <h2 className="text-2xl font-bold mb-2">Recompensas</h2>
    <p className="text-sm text-muted-foreground mb-4">
      Troque seus pontos por benefícios exclusivos.
    </p>

   {/* CARD DE PONTOS — PREMIUM */}
<Card
  className="
    relative overflow-hidden p-6 rounded-3xl shadow-2xl
    bg-gradient-to-br from-purple-600/70 via-pink-500/70 to-orange-400/70
    text-white
  "
>
  {/* EFEITO DE LUZ / GLOW INTERNO */}
  <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_top_left,white,transparent_60%)]" />

  {/* PARTICULAS SUAVES */}
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute w-20 h-20 bg-white/10 rounded-full blur-2xl top-6 left-10 animate-pulse" />
    <div className="absolute w-16 h-16 bg-white/5 rounded-full blur-xl bottom-6 right-6 animate-ping" />
  </div>

  {/* CONTEÚDO */}
  <div className="relative z-10 text-center">
    <div className="flex items-center justify-center gap-2 mb-1">
      <Sparkles className="w-5 h-5 text-white drop-shadow" />
      <span className="text-sm font-semibold tracking-wide uppercase opacity-90">
        Seus Pontos
      </span>
      <Sparkles className="w-5 h-5 text-white drop-shadow" />
    </div>

    {/* CONTADOR ANIMADO */}
    <div
      className="
        text-6xl font-black tracking-tight
        drop-shadow-[0_4px_10px_rgba(0,0,0,0.4)]
        animate-[pulse_2s_ease-in-out_infinite]
      "
    >
      {points}
    </div>

    {/* MENSAGEM */}
    <p className="text-sm mt-3 text-white/90 font-medium">
      Continue completando missões para subir de nível!
    </p>

    {/* BADGES */}
    <div className="flex items-center justify-center gap-3 mt-4">
      <div className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold">
        🔥 XP Boost ativo
      </div>
      <div className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold">
        ⭐  +50 por missão
      </div>
    </div>
  </div>
</Card>

    {/* LISTA DE RECOMPENSAS */}
    {[
      {
        title: "Receita Premium Exclusiva",
        cost: 100,
        icon: BookOpen,
        rarity: "Comum",
        color: "from-green-300 to-green-500",
      },
      {
        title: "Desafio Especial 7 Dias",
        cost: 200,
        icon: Target,
        rarity: "Raro",
        color: "from-purple-400 to-fuchsia-500",
      },
      {
        title: "Sticker Digital SlimFit",
        cost: 50,
        icon: Gift,
        rarity: "Comum",
        color: "from-amber-300 to-orange-500",
      },
      {
        title: "Receita Premium Pro",
        cost: 350,
        icon: BookOpen,
        rarity: "Épico",
        color: "from-pink-400 to-rose-600",
      },
      {
        title: "Skin exclusiva do App",
        cost: 500,
        icon: Sparkles,
        rarity: "Lendário",
        color: "from-yellow-300 to-orange-400",
      },
    ].map((reward, i) => {
      const Icon = reward.icon;
      const progress = Math.min((points / reward.cost) * 100, 100);
      const canClaim = points >= reward.cost;

      return (
        <Card
          key={i}
          className="relative p-4 rounded-xl shadow-lg overflow-hidden backdrop-blur-xl bg-white/70 border border-white/40"
        >
          {/* brilho */}
          <div
            className={`absolute inset-0 opacity-20 bg-gradient-to-br ${reward.color}`}
          />

          <div className="relative flex items-center gap-4 z-10">

            {/* Ícone grande */}
            <div
              className={`
                w-14 h-14 rounded-2xl flex items-center justify-center
                shadow-md bg-white/40 backdrop-blur-lg border border-white/50
              `}
            >
              <Icon className="w-7 h-7 text-primary" />
            </div>

            {/* Texto */}
            <div className="flex-1">
              <h3 className="font-semibold text-sm">{reward.title}</h3>

              <div className="flex items-center gap-2 text-xs mt-1">
                <span className="text-muted-foreground">{reward.cost} pts</span>

                {/* raridade */}
                <span
                  className={`
                    px-2 py-0.5 rounded-full text-[10px] font-semibold
                    ${
                      reward.rarity === "Comum"
                        ? "bg-gray-200 text-gray-700"
                        : reward.rarity === "Raro"
                        ? "bg-purple-200 text-purple-700"
                        : reward.rarity === "Épico"
                        ? "bg-pink-200 text-pink-700"
                        : "bg-yellow-200 text-yellow-800"
                    }
                  `}
                >
                  {reward.rarity}
                </span>
              </div>

              {/* barra de progresso */}
              <div className="mt-3">
                <div className="h-2 bg-black/10 rounded-full overflow-hidden">
                  <div
                    className={`
                      h-full rounded-full transition-all duration-700
                      ${canClaim ? "bg-primary" : "bg-primary/40"}
                    `}
                    style={{ width: `${progress}%` }}
                  />
                </div>

                {/* texto da barra */}
                {!canClaim ? (
                  <p className="text-[10px] text-muted-foreground mt-1">
                    Faltam <strong>{reward.cost - points}</strong> pontos
                  </p>
                ) : (
                  <p className="text-[10px] text-success mt-1 font-medium">
                    Disponível para resgatar!
                  </p>
                )}
              </div>
            </div>

            {/* botão */}
            <Button
              size="sm"
              disabled={!canClaim}
              className={`
                transition-all ml-2
                ${canClaim ? "bg-primary text-white shadow-md" : "opacity-40"}
              `}
            >
              Resgatar
            </Button>
          </div>
        </Card>
      );
    })}
  </div>
)}

 </div>
 
{/* BOTTOM BAR PREMIUM ANIMADO */}
<div
  className="
    fixed bottom-0 left-1/2 -translate-x-1/2
    w-full max-w-[430px]
    h-20 px-5
    flex items-center justify-between
    z-50

    bg-white/60
    backdrop-blur-3xl
    border-t border-white/30
    shadow-[0_-10px_30px_rgba(0,0,0,0.15)]
    rounded-b-3xl
  "
>
  {tabs.map((tab) => {
    const Icon = tab.icon;
    const isActive = activeTab === tab.id;

    return (
      <button
        key={tab.id}
        onClick={() => setActiveTab(tab.id)}
        className="relative flex flex-col items-center justify-center w-[70px]"
      >
        {/* BOLHA ANIMADA ATRÁS DO ITEM ATIVO */}
        <AnimatePresence>
          {isActive && (
            <motion.div
              layoutId="activeBubble"
              className="
                absolute -top-1
                w-12 h-12
                rounded-2xl
                bg-gradient-to-br from-primary to-purple-500 
                shadow-[0_0_15px_rgba(139,92,246,0.55)]
              "
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.4 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
            />
          )}
        </AnimatePresence>

        {/* ÍCONE */}
        <motion.div
          animate={isActive ? { scale: 1.25 } : { scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
          className={`
            relative z-10
            p-2 rounded-xl
            ${isActive ? "text-white" : "text-gray-600"}
          `}
        >
          <Icon className="w-6 h-6" />
        </motion.div>

        {/* LABEL */}
        <motion.span
          className={`text-[11px] font-medium mt-1 ${
            isActive ? "text-primary" : "text-gray-500"
          }`}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.6, y: 2 }}
          transition={{ duration: 0.2 }}
        >
          {tab.label}
        </motion.span>
      </button>
    );
  })}
</div>

              </div>
            </div>
          </div>
        </div>

               {/* BLOCO PREMIUM — ROTINA */}
<div className="w-full px-4 animate-in fade-in duration-500">

  <Card className="
    p-6 
    rounded-2xl 
    shadow-lg 
    bg-white/90 
    backdrop-blur-md 
    border border-primary/10 
    mx-auto 
    max-w-[480px] 
  ">
    <h2 className="text-2xl font-bold mb-5 text-center leading-tight">
      <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
        Não é promessa: é rotina.
      </span>
    </h2>

    <div className="space-y-5">

      {/* ITEM 1 */}
      <div className="flex items-start gap-4">
        <div className="
          w-12 h-12 
          rounded-xl 
          bg-primary/10 
          flex items-center justify-center 
          shadow-inner
          flex-shrink-0
        ">
          <BookOpen className="w-6 h-6 text-primary" />
        </div>

        <div className="flex-1">
          <h3 className="font-semibold text-base mb-1">
            +200 receitas criadas por nutricionistas
          </h3>
          <p className="text-sm text-muted-foreground leading-snug">
            Sem passar fome. Alimentação saudável e gostosa.
          </p>
        </div>
      </div>

      {/* ITEM 2 */}
      <div className="flex items-start gap-4">
        <div className="
          w-12 h-12 
          rounded-xl 
          bg-primary/10 
          flex items-center justify-center 
          shadow-inner
          flex-shrink-0
        ">
          <Flame className="w-6 h-6 text-primary" />
        </div>

        <div className="flex-1">
          <h3 className="font-semibold text-base mb-1">
            Treinos personalizados (20–45 min)
          </h3>
          <p className="text-sm text-muted-foreground leading-snug">
            Adaptados ao seu nível e rotina. Sem desculpas.
          </p>
        </div>
      </div>

      {/* ITEM 3 */}
      <div className="flex items-start gap-4">
        <div className="
          w-12 h-12 
          rounded-xl 
          bg-primary/10 
          flex items-center justify-center 
          shadow-inner
          flex-shrink-0
        ">
          <Target className="w-6 h-6 text-primary" />
        </div>

        <div className="flex-1">
          <h3 className="font-semibold text-base mb-1">
            Acompanhamento diário com missões e provas reais
          </h3>
          <p className="text-sm text-muted-foreground leading-snug">
            Marcar sem fazer é só ilusão. Aqui é execução de verdade.
          </p>
        </div>
      </div>

    </div>
  </Card>


         {/* BLOCO PREMIUM 2 — Resultado do Quiz */}
<Card className="p-6 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] bg-gradient-to-b from-white to-purple-50/60 border border-primary/20 mx-auto max-w-[520px]">

  {/* Badge */}
  <div className="flex items-center gap-2 mb-4">
    <span className="px-3 py-1 text-xs font-semibold rounded-full bg-primary/10 text-primary">
      Resultado do seu Quiz
    </span>
  </div>

  {/* Resultado */}
  <h3 className="text-2xl font-extrabold text-primary mb-3">
    {quizResult}
  </h3>

  {/* Descrição premium */}
  <p className="text-sm text-muted-foreground leading-relaxed mb-5">
    Com base nas suas respostas, identificamos exatamente o que está travando
    sua evolução. Agora você tem clareza do caminho certo e isso já te coloca
    à frente de 90% das pessoas que tentam emagrecer sozinhas.
  </p>

  <div className="bg-white/70 backdrop-blur-md p-4 rounded-xl border border-primary/10 shadow-inner mb-6">
    <p className="text-sm text-foreground leading-relaxed">
      Criamos uma rotina personalizada para o seu tipo de perfil simples,
      prática e feita para você finalmente criar consistência de verdade.
    </p>
  </div>

  {/* CTA */}
  <Button
    onClick={onContinue}
    className="w-full text-sm py-3 rounded-xl font-semibold shadow-lg bg-gradient-to-r from-primary to-purple-600 text-white"
  >
    ver completo
  </Button>

</Card>

        </div>
      </div>
    </div>
  );
};

export default PhoneSimulator;
