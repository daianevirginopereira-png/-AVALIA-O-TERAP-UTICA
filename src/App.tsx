import { useState, useMemo } from "react";
import { motion } from "motion/react";
import {
  TrendingUp,
  Sparkles,
  Heart,
  Quote,
  ChevronRight,
  Shield,
  Activity,
  Sun,
  Lock,
  Star,
  MessageCircle,
} from "lucide-react";

const PERGUNTAS_TEXTO = [
  {
    id: "q2",
    numero: 2,
    titulo: "Carta para sua adolescência",
    texto:
      "Se você pudesse sentar com aquela menina que estava iniciando a adolescência e passando por dias difíceis, quais palavras diria a ela?",
  },
  {
    id: "q3",
    numero: 3,
    titulo: "Sua essência hoje",
    texto: "Se você pudesse definir a Geovanna de hoje em uma frase, qual seria?",
  },
  {
    id: "q4",
    numero: 4,
    titulo: "Seus limites e escolhas",
    texto:
      "Você aprendeu que não precisa contar sua história para todo mundo. Pensando bem, existem vários estados: Estados Unidos, estado da Califórnia, estado da União Soviética, estados republicanos e até o estado celestial! Ou seja, você não está mentindo coisa nenhuma, só não está especificando qual é o estado! Kkkkkk. Afinal, nós damos informações básicas; quem dá manchete completa é jornalista!",
    subtexto:
      "Hoje você consegue respeitar seus limites e escolher o que deseja compartilhar sobre sua vida?",
  },
  {
    id: "q5",
    numero: 5,
    titulo: "Suas qualidades",
    texto: "Se você pudesse descrever três qualidades da Geovanna, quais seriam?",
  },
  {
    id: "q6",
    numero: 6,
    titulo: "Lembranças afetivas",
    texto: "Qual é a melhor lembrança que você guarda do seu pai e da sua mãe?",
  },
  {
    id: "q7",
    numero: 7,
    titulo: "Orgulho de 2026",
    texto:
      'Neste ano de 2026, quais foram as coisas que você fez que deixaram você muito orgulhosa de si mesma? Aquelas em que você pensou: "Mano, aqui eu fui muito top!"?',
  },
  {
    id: "q8",
    numero: 8,
    titulo: "Mensagem para 2027",
    texto:
      "Se você pudesse deixar uma mensagem de esperança para a Geovanna que vai entrar em 2027, o que diria a ela?",
  },
  {
    id: "q9",
    numero: 9,
    titulo: "Sonhos e objetivos",
    texto:
      "Quais são os sonhos e objetivos que você deseja realizar no primeiro semestre de 2027?",
  },
  {
    id: "q10",
    numero: 10,
    titulo: "Sua maior transformação",
    texto:
      "Olhando para a Geovanna que chegou aqui no início da terapia e para a Geovanna de hoje, qual foi a maior mudança que você percebe em si mesma?",
  },
  {
    id: "q11",
    numero: 11,
    titulo: "Olhar para os próximos anos",
    texto:
      "Quando você pensa nos próximos anos, ainda sente receio de que sua vida não aconteça como gostaria? Tem medo de olhar para trás e perceber que não conseguiu construir o futuro que sonhou?",
  },
  {
    id: "q12",
    numero: 12,
    titulo: "Crescimento profissional",
    texto:
      "Hoje, como você enxerga sua capacidade de crescer profissionalmente? Você acredita que tem condições de conquistar tudo aquilo que deseja na sua profissão?",
  },
  {
    id: "q13",
    numero: 13,
    titulo: "Independência financeira",
    texto:
      "O quanto é importante para você conquistar seu próprio dinheiro e ter condições de se sustentar sem precisar depender financeiramente de outras pessoas? Ainda sente essa necessidade de fazer tudo por conta própria?",
  },
  {
    id: "q14",
    numero: 14,
    titulo: "Confiança e estabilidade",
    texto:
      "Quando pensa na sua vida financeira, você se sente confiante de que conseguirá conquistar sua casa, seu carro, ter estabilidade e proporcionar a vida que deseja para si mesma?",
  },
  {
    id: "q15",
    numero: 15,
    titulo: "Sonhos profissionais e financeiros",
    texto:
      "Seus sonhos profissionais e financeiros continuam sendo os mesmos? Hoje você se sente mais preparada e confiante para correr atrás deles ou ainda existe alguma insegurança de não conseguir chegar onde deseja?",
  },
];

export default function App() {

  const [respostas, setRespostas] = useState<Record<string, string>>({});
  const [culpa, setCulpa] = useState<number | null>(null);
  const [usuario, setUsuario] = useState("Geovanna");
  const [dataFicha, setDataFicha] = useState(() => {
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, "0");
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const yyyy = today.getFullYear();
    return `${dd}/${mm}/${yyyy}`;
  });

  const handleRespostaChange = (question: string, value: string) => {
    setRespostas(prev => ({ ...prev, [question]: value }));
  };

  const degraus = [
    { name: "Sobrevivendo", icon: Sparkles },
    { name: "Despertando", icon: Sun },
    { name: "Enfrentando", icon: Shield },
    { name: "Curando", icon: Heart },
    { name: "Evoluindo", icon: TrendingUp },
    { name: "Transformação", icon: Star },
  ];

  // Inverting the logic: high guilt (10) means base level (0), low guilt (0) means top level (5)
  const nivel = useMemo(() => {
    if (culpa === null) return 3;
    const progresso = 10 - culpa; // 0 to 10
    const val = Math.floor(progresso / (10 / (degraus.length - 1)));
    return Math.max(0, Math.min(val, degraus.length - 1));
  }, [culpa, degraus.length]);

  const particles = useMemo(() => Array.from({ length: 20 }), []);

  const whatsappMessage = useMemo(() => {
    let msg = `Olá, Miss Daiane! 😊\n`;
    msg += `Acabei de preencher minha Retrospectiva Terapêutica (8 sessões desde setembro):\n\n`;
    if (usuario) msg += `👤 *Paciente:* ${usuario}\n`;
    msg += `📅 *Data:* ${dataFicha}\n`;
    msg += `🌱 *Estágio Atual de Evolução:* ${degraus[nivel].name}\n\n`;

    if (culpa !== null) {
      msg += `*1. Nota para a culpa que ainda sinto:* ${culpa}/10\n\n`;
    }

    PERGUNTAS_TEXTO.forEach((p) => {
      const val = respostas[p.id]?.trim();
      if (val) {
        msg += `*${p.numero}. ${p.titulo}:*\n"${val}"\n\n`;
      }
    });

    msg += `Quero continuar me cuidando e evoluindo com suas sessões! 💜`;
    return msg;
  }, [usuario, dataFicha, nivel, respostas, culpa, degraus]);

  return (
    <div className="min-h-screen bg-[#fbf7f4] text-[#4a3f35] font-sans selection:bg-[#d7b0c1]/30 overflow-x-hidden">
      {/* BACKGROUND ELEMENTS */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#d7b0c1]/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#a68b7c]/10 rounded-full blur-[100px]" />
        
        {/* PARTICLES */}
        {particles.map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * 100 + "%", 
              y: Math.random() * 100 + "%",
              opacity: Math.random() * 0.3 + 0.1,
              scale: Math.random() * 0.5 + 0.5
            }}
            animate={{ 
              y: [null, (Math.random() - 0.5) * 200 + "px"],
              opacity: [null, Math.random() * 0.3 + 0.2, 0.1]
            }}
            transition={{ 
              duration: Math.random() * 15 + 10, 
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute w-1 h-1 bg-[#d7b0c1] rounded-full"
          />
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12">
        {/* HEADER */}
        <header className="text-center mb-20 flex flex-col items-center pt-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <h1 className="text-4xl md:text-5xl font-black text-[#4a3f35] tracking-tight">
              Avaliação Terapêutica Emocional
            </h1>
            <p className="text-xl text-[#a68b7c] font-medium italic">
              “Pequenos passos também constroem grandes evoluções.”
            </p>
          </motion.div>
        </header>

        {/* QUESTIONNAIRE SECTION */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24 space-y-12"
        >
          {/* USER INFO */}
          <div className="grid md:grid-cols-2 gap-6 p-10 bg-white/60 backdrop-blur-xl rounded-[40px] border border-white shadow-xl shadow-[#a68b7c]/5">
            <div className="space-y-2">
              <label className="block text-xs font-black uppercase tracking-widest text-[#a68b7c] pl-1">
                Nome Completo
              </label>
              <input
                type="text"
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                placeholder="Seu nome"
                className="w-full p-4 rounded-2xl border border-[#d7b0c1]/20 bg-white/80 focus:outline-none focus:ring-2 focus:ring-[#d7b0c1]/30 transition-all text-[#4a3f35] font-medium"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-xs font-black uppercase tracking-widest text-[#a68b7c] pl-1">
                Data do Atendimento
              </label>
              <input
                type="text"
                value={dataFicha}
                onChange={(e) => setDataFicha(e.target.value)}
                placeholder="00/00/0000"
                className="w-full p-4 rounded-2xl border border-[#d7b0c1]/20 bg-white/80 focus:outline-none focus:ring-2 focus:ring-[#d7b0c1]/30 transition-all text-[#4a3f35] font-medium"
              />
            </div>
          </div>

          {/* RETROSPECTIVE INTRO */}
          <div className="bg-gradient-to-br from-[#a68b7c] to-[#8f7668] text-white rounded-[40px] p-8 sm:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute -top-16 -right-16 w-56 h-56 bg-[#d7b0c1]/20 rounded-full blur-[60px] pointer-events-none" />
            <div className="relative z-10 flex flex-col sm:flex-row items-start gap-6">
              <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
                <Sparkles size={28} className="text-white" />
              </div>
              <div className="space-y-3">
                <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-snug">
                  Geovanna, hoje quero fazer uma retrospectiva da nossa caminhada.
                </h2>
                <p className="text-base sm:text-lg text-white/90 leading-relaxed font-medium">
                  Foram oito sessões desde setembro, e quero que você tenha a oportunidade de olhar para sua história, reconhecer suas conquistas e perceber o quanto caminhou.
                </p>
              </div>
            </div>
          </div>

          {/* FIXED 10 QUESTIONS */}
          <div className="space-y-6">
            {/* QUESTION 1 - GUILT 0 TO 10 */}
            <div className="bg-white/80 backdrop-blur-xl rounded-[36px] p-8 sm:p-10 border border-white shadow-xl shadow-[#a68b7c]/5 space-y-6">
              <div className="flex items-start gap-4">
                <span className="w-10 h-10 rounded-2xl bg-[#d7b0c1]/25 text-[#a68b7c] font-black text-sm flex items-center justify-center shrink-0">
                  01
                </span>
                <div className="flex-1 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <p className="text-base sm:text-lg font-bold text-[#4a3f35] leading-relaxed">
                    Geovanna, quando você ouve que o mais importante nunca foram a caneta e o caderno, mas as palavras que vieram do coração, diante dessa reflexão, qual nota, de 0 a 10, você daria para a culpa que ainda sente?
                  </p>
                  <span className="self-start shrink-0 text-xs font-black bg-[#fbf7f4] px-3.5 py-1.5 rounded-full text-[#a68b7c] border border-[#d7b0c1]/25 shadow-inner">
                    {culpa !== null ? `${culpa} / 10` : "0–10"}
                  </span>
                </div>
              </div>

              <div className="bg-[#fbf7f4]/80 border border-[#d7b0c1]/20 rounded-2xl p-5 sm:p-6 space-y-3">
                <div className="grid grid-cols-11 gap-1.5 sm:gap-2">
                  {Array.from({ length: 11 }, (_, n) => {
                    const selected = culpa === n;
                    return (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setCulpa(n)}
                        className={`h-11 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                          selected
                            ? "bg-[#a68b7c] text-white shadow-md scale-105"
                            : "bg-white text-[#4a3f35]/70 border border-[#d7b0c1]/20 hover:border-[#a68b7c]/40 hover:text-[#4a3f35]"
                        }`}
                      >
                        {n}
                      </button>
                    );
                  })}
                </div>
                <div className="flex justify-between text-[11px] font-semibold text-[#a68b7c]/80">
                  <span>0 · Sem culpa</span>
                  <span>10 · Culpa intensa</span>
                </div>
              </div>
            </div>

            {/* QUESTIONS 2 TO 10 */}
            {PERGUNTAS_TEXTO.map((pergunta) => (
              <div
                key={pergunta.id}
                className="group bg-white/80 backdrop-blur-xl rounded-[36px] p-8 sm:p-10 border border-white shadow-xl shadow-[#a68b7c]/5 space-y-5"
              >
                <div className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-2xl bg-[#d7b0c1]/25 text-[#a68b7c] font-black text-sm flex items-center justify-center shrink-0">
                    {String(pergunta.numero).padStart(2, "0")}
                  </span>
                  <div className="space-y-3 flex-1">
                    <label
                      htmlFor={pergunta.id}
                      className="block text-base sm:text-lg font-bold text-[#4a3f35] leading-relaxed"
                    >
                      {pergunta.texto}
                    </label>
                    {pergunta.subtexto && (
                      <p className="text-base sm:text-lg font-bold text-[#a68b7c] leading-relaxed">
                        {pergunta.subtexto}
                      </p>
                    )}
                  </div>
                </div>

                <textarea
                  id={pergunta.id}
                  value={respostas[pergunta.id] || ""}
                  onChange={(e) => handleRespostaChange(pergunta.id, e.target.value)}
                  placeholder="Escreva com o coração..."
                  className="w-full bg-[#fbf7f4]/80 border border-[#d7b0c1]/20 rounded-2xl p-5 text-[#4a3f35] focus:outline-none focus:ring-2 focus:ring-[#d7b0c1]/40 focus:bg-white transition-all min-h-[120px] resize-y shadow-inner leading-relaxed"
                />
              </div>
            ))}
          </div>
        </motion.section>

        <div className="grid lg:grid-cols-12 gap-12 items-center mt-20">
          {/* LEFT: QUOTE */}
          <div className="lg:col-span-5 space-y-8">
            {/* QUOTE CARD */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-[#a68b7c] text-white rounded-[40px] p-8 shadow-2xl relative overflow-hidden group"
            >
              <Quote className="absolute top-4 right-4 text-white/10 w-20 h-20 rotate-12 group-hover:rotate-0 transition-transform duration-500" />
              <p className="text-xl font-medium leading-relaxed italic relative z-10 mb-6">
                "Permitir-se sentir, acolher as nossas feridas e compreender o próprio tempo é o caminho mais bonito para florescer em nossa essência."
              </p>
              <div className="flex items-center gap-2 text-white/60 text-xs font-bold uppercase tracking-[0.2em] relative z-10">
                <div className="w-8 h-[1px] bg-white/20" />
                Reflexão Terapêutica
              </div>
            </motion.div>
          </div>

          {/* RIGHT: 3D STAIRCASE */}
          <div className="lg:col-span-7 h-[850px] relative mt-10 lg:mt-0">
            {/* Luminous Glow Background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[80%] bg-[#d7b0c1]/10 rounded-full blur-[100px] rotate-[-20deg]" />
            
            <div className="relative h-full w-full flex flex-col-reverse items-center justify-between py-10 perspective-[1200px]">
              
              {/* CONNECTING LINE */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
                <motion.path
                  id="evolution-path"
                  d="M 300 750 L 250 620 L 320 500 L 280 380 L 350 260 L 310 140"
                  fill="none"
                  stroke="url(#gradient-line)"
                  strokeWidth="2"
                  strokeDasharray="8 8"
                  initial={{ pathLength: 0 }}
                  animate={{ 
                    pathLength: 1,
                    strokeDashoffset: [-16, 0]
                  }}
                  transition={{ 
                    pathLength: { duration: 3, ease: "easeInOut" },
                    strokeDashoffset: { duration: 1.2, repeat: Infinity, ease: "linear" }
                  }}
                />
                <defs>
                  <linearGradient id="gradient-line" x1="0" y1="1" x2="0" y2="0">
                    <stop offset="0%" stopColor="#d7b0c1" />
                    <stop offset="100%" stopColor="#a68b7c" />
                  </linearGradient>
                </defs>
              </svg>

              {degraus.map((degrau, index) => {
                const ativo = index <= nivel;
                const atual = index === nivel;
                const xOffset = index % 2 === 0 ? -45 : 45;
                
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -50, rotateX: 45, y: 0 }}
                    whileInView={{ 
                      opacity: 1, 
                      x: xOffset, 
                      rotateX: [35, 37, 35], 
                      z: index * 10,
                      y: [0, -6, 0]
                    }}
                    viewport={{ once: true }}
                    transition={{
                      opacity: { duration: 0.8, delay: index * 0.1 },
                      x: { duration: 0.8, delay: index * 0.1, type: "spring", stiffness: 80 },
                      z: { duration: 0.8, delay: index * 0.1 },
                      y: {
                        duration: 3 + index * 0.5,
                        repeat: Infinity,
                        ease: "easeInOut"
                      },
                      rotateX: {
                        duration: 4 + index * 0.6,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }
                    }}
                    className={`
                      group relative
                      w-[280px] md:w-[380px]
                      h-24
                      flex items-center justify-between
                      px-10
                      rounded-[30px]
                      transition-all duration-700
                      ${ativo 
                        ? "bg-white shadow-[0_30px_60px_rgba(166,139,124,0.15)] border-b-8 border-[#a68b7c]/10" 
                        : "bg-white/40 backdrop-blur-md opacity-40 border-b-2 border-white/20"
                      }
                      before:absolute before:inset-0 before:rounded-[30px] before:bg-gradient-to-tr before:from-white/0 before:to-white/30
                    `}
                  >
                    {/* Glow effect for completed steps */}
                    {ativo && (
                      <div className="absolute inset-[-6px] bg-gradient-to-r from-[#d7b0c1]/20 to-[#a68b7c]/10 rounded-[36px] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    )}

                    <div className="flex items-center gap-5 relative z-10">
                      <div className={`
                        w-14 h-14 rounded-2xl flex items-center justify-center
                        ${ativo ? 'bg-[#fbf7f4] shadow-inner text-[#a68b7c]' : 'bg-transparent text-[#4a3f35]/20'}
                        transition-transform duration-700 group-hover:scale-110
                      `}>
                        <degrau.icon size={28} />
                      </div>
                      <div>
                        <h3 className={`font-black text-2xl tracking-tighter ${ativo ? 'text-[#4a3f35]' : 'text-[#4a3f35]/30'}`}>
                          {degrau.name}
                        </h3>
                        {index === 0 && <span className="text-[10px] uppercase font-black text-[#d7b0c1] tracking-[0.2em]">Raiz</span>}
                        {index === degraus.length - 1 && <span className="text-[10px] uppercase font-black text-[#a68b7c] tracking-[0.2em]">Plenitude</span>}
                      </div>
                    </div>

                    {ativo ? (
                      <div className="w-10 h-10 rounded-full bg-[#fbf7f4] flex items-center justify-center relative z-10 transition-all group-hover:bg-[#a68b7c] group-hover:scale-110 shadow-sm">
                        <ChevronRight className={`w-5 h-5 text-[#a68b7c] group-hover:text-white transition-colors`} />
                      </div>
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-transparent flex items-center justify-center relative z-10 opacity-20">
                        <Lock size={18} className="text-[#4a3f35]" />
                      </div>
                    )}

                    {/* CURRENT CHARACTER */}
                    {atual && (
                      <motion.div
                        layoutId="active-character"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ 
                          y: [-110, -125, -110],
                          opacity: 1,
                          scale: [1, 1.05, 1]
                        }}
                        transition={{ 
                          y: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
                          scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                        }}
                        className="absolute left-1/2 -translate-x-1/2 z-50 pointer-events-none"
                      >
                        <div className="relative group/character">
                           <div className="absolute inset-0 bg-[#d7b0c1]/40 rounded-full blur-3xl animate-pulse" />
                           <div className="w-16 h-16 bg-white rounded-3xl shadow-2xl border border-[#d7b0c1]/20 flex items-center justify-center text-[#a68b7c]">
                             <Activity size={32} />
                           </div>
                           <motion.div
                            animate={{ scale: [1, 1.3, 1], opacity: [0, 1, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="absolute -top-4 -right-4 text-xs text-[#d7b0c1]"
                           >
                              <Sparkles size={20} />
                           </motion.div>
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* RESULTS SECTION */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 bg-white/80 backdrop-blur-2xl rounded-[60px] shadow-2xl p-12 lg:p-16 border border-white relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#d7b0c1]/5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          
          <div className="relative z-10">
            <div className="flex gap-4 text-[#4a3f35]/60 text-lg">
              <div className="mt-1 text-[#d7b0c1] shrink-0"><Heart size={24} /></div>
              <p className="font-medium leading-relaxed">
                O autoperdão e o acolhimento das feridas são seus maiores aliados agora. Continue cultivando sua paz.
              </p>
            </div>

            {/* Divider */}
            <div className="h-[1px] bg-[#a68b7c]/15 my-8" />

            {/* MESSAGE TO CONTINUE THERAPIES */}
            <div className="flex flex-col sm:flex-row items-center gap-6 bg-gradient-to-r from-[#d7b0c1]/10 to-[#a68b7c]/5 p-6 rounded-[32px] border border-[#d7b0c1]/20">
              <div className="w-14 h-14 rounded-2xl bg-[#a68b7c]/15 flex items-center justify-center text-[#a68b7c] shrink-0 shadow-sm">
                <Sparkles size={28} className="animate-pulse text-[#c78fa7]" />
              </div>
              <div className="flex-1 text-center sm:text-left space-y-1">
                <h4 className="font-bold text-[#4a3f35] text-lg">
                  O compromisso com o seu florescer
                </h4>
                <p className="text-base text-[#4a3f35]/70 leading-relaxed font-medium">
                  A jornada do autoconhecimento e da cura é um caminhar contínuo. Continuar com o acompanhamento terapêutico é honrar o seu processo, oferecendo um espaço seguro para que cada descoberta se transforme em força e paz interior.
                </p>
              </div>
            </div>

            {/* WhatsApp CTA Action Button */}
            <div className="mt-10 flex flex-col items-center justify-center gap-4">
              <motion.a
                id="whatsapp-button"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={`https://wa.me/556492726558?text=${encodeURIComponent(whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-10 py-5 rounded-full bg-[#a68b7c] hover:bg-[#957b6c] text-white font-black text-sm uppercase tracking-[0.2em] shadow-xl shadow-[#a68b7c]/20 hover:shadow-[#a68b7c]/35 flex items-center justify-center gap-3 transition-colors cursor-pointer relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-[#d7b0c1]/15 translate-y-full group-hover:translate-y-0 transition-transform duration-500 rounded-full" />
                <MessageCircle size={20} className="text-white relative z-10 animate-bounce" />
                <span className="relative z-10 text-white">Enviar Avaliação</span>
              </motion.a>
            </div>
          </div>
        </motion.section>

        <footer className="mt-20 text-center pb-10">
          <div className="flex justify-center gap-4 mb-4">
             <div className="w-8 h-[1px] bg-[#a68b7c]/30 self-center" />
             <div className="text-[#a68b7c] font-serif text-lg tracking-widest italic">Miss. Daiane</div>
             <div className="w-8 h-[1px] bg-[#a68b7c]/30 self-center" />
          </div>
          <p className="text-[#4a3f35]/40 text-[10px] uppercase font-black tracking-[0.4em]">
            Terapeuta Emocional
          </p>
        </footer>
      </div>
    </div>
  );
}

