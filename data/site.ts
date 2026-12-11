export const brand = "ClimaForma";
export const siteUrl = "https://cabral7378.github.io/climaforma-previa/";

export const navigation = [
  { href: "#servicos", label: "Serviços" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#duvidas", label: "Dúvidas" },
];

// Use o número em formato internacional, com DDI e DDD, quando for definido.
const whatsappNumber = "";

export function whatsappLink(
  message = "Olá! Gostaria de pedir um orçamento para instalação de ar-condicionado.",
) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const additionalServices = [
  {
    title: "Higienização",
    description: "Limpeza de filtros e da unidade interna para cuidar do aparelho que você já usa.",
    linkText: "Orçar higienização",
    message: "Olá! Gostaria de um orçamento para higienização do meu ar-condicionado.",
    icon: "sparkles",
  },
  {
    title: "Retirada e reinstalação",
    description: "Mudou de endereço ou de cômodo? Leve seu aparelho para o novo espaço.",
    linkText: "Orçar reinstalação",
    message: "Olá! Gostaria de um orçamento para retirada e reinstalação do meu ar-condicionado.",
    icon: "move",
  },
] as const;

export const steps = [
  {
    title: "Conte o que você precisa",
    description: "Mande o modelo do aparelho, o bairro e fotos do local pelo WhatsApp.",
  },
  {
    title: "Combine a instalação",
    description: "Confira o orçamento, os materiais previstos e a data do serviço.",
  },
  {
    title: "Ligue e aproveite",
    description: "Ao final, o aparelho é testado e você recebe orientações de uso e limpeza.",
  },
];

export const questions = [
  {
    question: "O que preciso mandar para pedir um orçamento?",
    answer: "Informe o bairro, a marca e o modelo do aparelho, se já tiver escolhido. Fotos da parede interna e do local previsto para a unidade externa ajudam a avaliar a instalação.",
  },
  {
    question: "Vocês instalam aparelhos em apartamentos?",
    answer: "Sim. Em apartamentos, a instalação depende da infraestrutura disponível e das regras do condomínio para a unidade externa e a passagem da tubulação.",
  },
  {
    question: "O que pode mudar o valor da instalação?",
    answer: "A distância entre as unidades, o acesso ao local e a infraestrutura existente influenciam os materiais e o trabalho necessários. Esses pontos são avaliados antes do agendamento.",
  },
  {
    question: "Ainda não comprei o aparelho. Posso pedir orientação?",
    answer: "Pode. Informe o tamanho do cômodo e como ele é usado. Esses dados ajudam a orientar a escolha da capacidade e do ponto de instalação.",
  },
];
