import {
  BadgeCheck,
  Headset,
  MessageCircle,
  Presentation,
  type LucideIcon,
} from "lucide-react";

export const benefits: { title: string; icon: LucideIcon }[] = [
  { title: "Planilha 100% personalizada", icon: BadgeCheck },
  { title: "Dashboards em Power BI", icon: Presentation },
  { title: "Orientação inicial inclusa", icon: Headset },
  { title: "Atendimento direto pelo WhatsApp", icon: MessageCircle },
];

export const processSteps = [
  {
    number: "01",
    title: "Conversa inicial e diagnóstico",
    description: "Entendemos sua rotina, seus desafios e quais informações você precisa acompanhar.",
  },
  {
    number: "02",
    title: "Planilha desenhada para o seu negócio",
    description: "Definimos juntos o escopo e montamos uma solução alinhada aos seus processos.",
  },
  {
    number: "03",
    title: "Entrega e orientação inicial",
    description: "Você recebe a planilha e uma orientação para entender como começar a usar.",
  },
  {
    number: "04",
    title: "Acompanhamento e ajustes",
    description: "Conversamos sobre dúvidas e ajustes combinados para a solução fazer sentido na prática.",
  },
] as const;

// TODO: revisar as respostas e prazos com o responsável pelo negócio antes da publicação.
export const faqs = [
  {
    question: "Como funciona a cobrança por hora?",
    answer:
      "O valor de referência é R$ 300 por hora. Antes de iniciar, conversamos sobre sua necessidade e alinhamos o escopo e a estimativa de horas.",
  },
  {
    question: "A planilha é feita para o meu negócio?",
    answer:
      "Sim. A estrutura é pensada a partir da sua rotina e das informações que você precisa organizar. O escopo é definido em conversa.",
  },
  {
    question: "A solução pode funcionar com Power BI?",
    answer:
      "Podemos conversar sobre dashboards em Power BI e avaliar se são adequados para os dados e objetivos do seu negócio.",
  },
  {
    question: "Vocês oferecem suporte depois da entrega?",
    answer:
      "A orientação inicial faz parte do processo. O formato de acompanhamento ou ajustes adicionais deve ser combinado conforme a necessidade.",
  },
  {
    question: "Qual é o prazo de entrega?",
    answer:
      "O prazo depende do escopo e da complexidade do projeto. Ele é combinado depois da conversa inicial e antes do início do trabalho.",
  },
  {
    question: "Atendem o meu tipo de negócio?",
    answer:
      "Atendemos pequenos e médios negócios. Conte um pouco sobre sua operação pelo WhatsApp para avaliarmos juntos o que faz sentido.",
  },
] as const;
