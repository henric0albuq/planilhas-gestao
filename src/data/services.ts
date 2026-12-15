import {
  BarChart3,
  Boxes,
  ClipboardList,
  Factory,
  FileSpreadsheet,
  LineChart,
  PackageCheck,
  ReceiptText,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    title: "Planilha financeira personalizada",
    description: "Uma estrutura feita para sua rotina, seus processos e a realidade do seu negócio.",
    icon: FileSpreadsheet,
  },
  {
    title: "Power BI",
    description: "Dashboards para visualizar indicadores e acompanhar seus dados com mais clareza.",
    icon: BarChart3,
  },
  {
    title: "Controle financeiro",
    description: "Registre entradas e saídas e acompanhe as movimentações do negócio.",
    icon: ReceiptText,
  },
  {
    title: "Fluxo de caixa",
    description: "Organize recebimentos e pagamentos para entender o caixa ao longo do tempo.",
    icon: LineChart,
  },
  {
    title: "Orientação inicial",
    description: "Uma conversa de apresentação para você começar a usar sua planilha com segurança.",
    icon: ClipboardList,
  },
  {
    title: "Gestão de estoque",
    description: "Acompanhe itens, lotes e validades em uma rotina de controle mais organizada.",
    icon: PackageCheck,
  },
  {
    title: "Clientes e fornecedores",
    description: "Centralize cadastros e consulte informações importantes em um só lugar.",
    icon: UsersRound,
  },
  {
    title: "Fichas técnicas",
    description: "Registre insumos e composição de produtos ou preparos da sua operação.",
    icon: Factory,
  },
  {
    title: "Precificação",
    description: "Organize custos e componentes do preço para apoiar decisões mais conscientes.",
    icon: Boxes,
  },
];

export const pricing = {
  eyebrow: "ORGANIZAÇÃO FINANCEIRA",
  title: "Pacote Planilhas Financeiras",
  amount: "R$ 300",
  unit: "/hora",
  description:
    "O escopo e o tempo são alinhados com você antes de começar. Conte o que seu negócio precisa.",
} as const;
