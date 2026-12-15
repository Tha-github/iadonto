// Taxa de implantação cobrada uma vez, igual em todos os planos.
export const dentistSiteSetupFee = 197;

export const dentistSitePlans = [
  { id: "1", label: "1 Página", monthly: 90, pages: "Uma página de tratamento" },
  { id: "3", label: "Até 3 Páginas", monthly: 110, pages: "Até três páginas de tratamento" },
  { id: "10", label: "Até 10 Páginas", monthly: 147, pages: "Até dez páginas de tratamento", featured: true },
] as const;

// Serviços cobertos pela mensalidade.
export const dentistSiteMonthlyServices = [
  "Hospedagem do site",
  "Certificado de segurança (SSL)",
  "Melhorias para o posicionamento no Google e nas IAs",
  "Manutenção mês a mês",
] as const;

// Benefícios incluídos em todos os planos.
export const dentistSitePlanBenefits = [
  "Design com a identidade da clínica",
  "SEO para o Google",
  "AEO para assistentes de IA",
  "Feito para celular e carregamento rápido",
  "Botão de WhatsApp em destaque",
  "Aviso de privacidade (LGPD)",
  "Publicação em até 7 dias úteis",
] as const;


export const dentistSiteQuestions = [
  { question: "Quanto custa um site para dentista?", answer: "A mensalidade é de R$ 90, R$ 110 ou R$ 147, conforme a quantidade de páginas de tratamento. Todos os planos têm uma taxa de implantação de R$ 197, paga uma vez no início." },
  { question: "O que é uma página de tratamento?", answer: "É uma página dedicada a apresentar um tratamento odontológico específico, como implantes, clareamento ou ortodontia, facilitando a compreensão do serviço e o contato pelo WhatsApp." },
  { question: "Em quanto tempo o site fica pronto?", answer: "O prazo informado para desenvolvimento e publicação é de até sete dias úteis. O envio dos materiais e as aprovações da clínica fazem parte do processo." },
  { question: "O site aparece no Google?", answer: "O site é desenvolvido com SEO e AEO, incluindo títulos, descrições, estrutura semântica e respostas organizadas para mecanismos de busca e assistentes. A indexação e o posicionamento dependem de diversos fatores e não possuem garantia de prazo ou posição." },
  { question: "O que está incluído na mensalidade?", answer: "Hospedagem do site, certificado de segurança (SSL), melhorias para o posicionamento no Google e nas IAs e manutenção mês a mês." },
  { question: "Preciso ter domínio?", answer: "Para publicar o site em um endereço próprio, será necessário possuir ou registrar um domínio. Caso ainda não tenha um, a situação poderá ser avaliada durante o orçamento." },
  { question: "Posso pedir mudanças depois?", answer: "Sim. Você pode pedir ajustes na avaliação da primeira versão, e a manutenção mês a mês está incluída na mensalidade. Mudanças maiores, como páginas novas, são combinadas à parte." },
];

export const dentistSiteSearch = {
  title: "Site para Dentista a partir de R$ 90 por mês | IAdonto",
  description: "Site profissional para dentistas e clínicas odontológicas a partir de R$ 90 por mês, com hospedagem, SSL e manutenção. Taxa de implantação de R$ 197 e entrega em até 7 dias úteis.",
  alt: "IAdonto. Site para dentista a partir de R$ 90 por mês, com WhatsApp em destaque.",
};
