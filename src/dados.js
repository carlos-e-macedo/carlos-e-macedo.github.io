// Conteúdo do site. Tudo aqui vem de docs/prompt.md, do Credly e do LinkedIn do Carlos.

export const clientes = [
  ['Compass', 'compass.png'], ['Piracanjuba', 'piracanjuba.svg'], ['Atvos', 'atvos.svg'], ['Dexco', 'dexco.png'],
  ['Raízen', 'raizen.svg'], ['BP Bioenergia', 'bp-bioenergia.png'], ['Bunge', 'bunge.png'], ['FS Bioenergia', 'fs.png'],
  ['Marisa', 'marisa.png'], ['Votorantim Cimentos', 'votorantim-cimentos.svg'], ['Santos Brasil', 'santos-brasil.png'],
  ['Swift', 'swift.svg'], ['Cerradinho', 'cerradinho.png'], ['UAU Ingleza', 'uau.png'], ['Gerdau', 'gerdau.svg'],
];

// fluxo: true quando os passos acontecem em sequência; senão são as peças do projeto
export const projetos = [
  {
    cliente: 'Piracanjuba',
    titulo: 'CleanCo IA',
    texto: 'Assistente de Clean Core: uma IA que ajuda consultores e empresas a planejar soluções SAP e estimar custos. Construí do zero a tela do chat, em SAP Fiori.',
    premio: '2º lugar no SAP Hack2Build 2024',
    link: ['https://community.sap.com/t5/technology-blog-posts-by-sap/partners-innovate-with-ai-solutions-using-sap-business-ai-and-sap-btp/ba-p/13925214', 'Ver publicação'],
    tec: ['Front-end', 'Integração', 'IA'],
    fluxo: false,
    passos: [['Criei o chat em SAP Fiori'], ['Fiz o histórico e o botão de nova conversa'], ['Integração com a API da IA, desenvolvida em Python'], ['Enviei o contexto para a IA']],
  },
  {
    cliente: 'Compass',
    titulo: 'Central de Aprovação',
    texto: 'Central de aprovações da Compass, que reúne as tarefas e quem pode aprová-las. Comecei numa equipe, fazendo as telas em Fiori, e hoje faço a manutenção de tudo.',
    tec: ['Front-end', 'Back-end', 'Automação', 'Integração', 'Segurança'],
    fluxo: false,
    passos: [['Mantenho o app de aprovações em Fiori Freestyle'], ['Cuido de dois back-ends CAP que se comunicam: tarefas e aprovadores'], ['Trabalho com Build Process Automation, Task Center e Cloud Integration'], ['Cuido de usuários e segurança no SAP BTP']],
  },
  {
    cliente: 'Atvos',
    titulo: 'Pipeline com governança',
    texto: 'Em um contrato de sustentação (AMS), automatizei a publicação de apps Fiori e CAP. Cada melhoria ou correção só ia para o ar depois da aprovação do responsável técnico do cliente.',
    tec: ['DevOps', 'Integração', 'Cloud Foundry'],
    fluxo: false,
    passos: [['Desenvolvi as pipelines de CI/CD'], ['Configurei cada projeto para ter a pipeline'], ['Configurei a aprovação do cliente, dando os acessos necessários'], ['Integrei com o SAP BTP para o deploy automático, sem depender de desenvolvedor']],
  },
  {
    cliente: 'Dexco',
    titulo: 'Do e-mail ao relatório',
    texto: 'Um relatório para acompanhar a prorrogação de ICMS. O cliente enviava uma planilha Excel por e-mail, e o sistema conferia o formato, gravava os dados no banco (HANA Cloud) e mostrava tudo em um relatório Fiori, uma página de consulta.',
    tec: ['Front-end', 'Back-end', 'Integração'],
    fluxo: false,
    passos: [['Desenvolvi o serviço em CAP'], ['Montei o relatório em Fiori: uma página para consultar os dados']],
  },
  {
    cliente: 'Raízen',
    titulo: 'Monitor de integrações',
    texto: 'Aplicativo para acompanhar as integrações entre sistemas: mostra quais deram certo e quais deram erro, e permite ver os dados enviados. Criei as telas em SAP Fiori e fiz a manutenção da parte em Node.js.',
    tec: ['Front-end', 'Back-end', 'Integração'],
    fluxo: false,
    passos: [['Desenvolvi o app para análise e monitoramento das interfaces, com tela de KPIs em SAP Fiori'], ['Disponibilizei o app no SAP Work Zone'], ['Fiz a manutenção dos back-ends em Node.js']],
  },
  {
    cliente: 'BP Bioenergia',
    titulo: 'Gestão de alçadas',
    texto: 'Construí o front-end inteiro para cadastrar aprovadores, com dados que vinham do S/4HANA.',
    tec: ['Front-end', 'Integração'],
    fluxo: false,
    passos: [['Construí o app Fiori para cadastrar aprovadores e consultar os logs para compliance'], ['Conectei o app aos dados do S/4HANA'], ['Criei a importação e a exportação de planilhas Excel']],
  },
];

export const modelos = [
  ['Sustentação (AMS)', 'Atendimento rápido, dentro do prazo combinado (SLA), inclusive em tarefas de DevOps.'],
  ['Time & Material', 'Alocado no time do cliente.'],
  ['Projeto fechado', 'Entrego um escopo definido, com metodologia ágil.'],
  ['Projetos independentes', 'Aplicativos e sites para outros clientes, por conta própria.'],
];

export const skills = [
  ['IA', ['Orquestração de IA', 'Claude Code', 'Codex', 'Agents', 'Subagents', 'Skills customizadas (.md)', 'MCP', 'Plugins', 'Joule Studio', 'SAP Business AI']],
  ['Front-end', ['UI5 (SAP Fiori)', 'React', 'React Native', 'JavaScript', 'HTML', 'CSS', 'XML', 'Bootstrap', 'Build Apps', 'SAP MDK']],
  ['Back-end', ['Node.js', 'SAP CAP', 'CDS', 'TypeScript', 'JavaScript', 'Java', 'Spring Boot', 'PHP', 'Python', 'ABAP clássico', 'SAP RAP']],
  ['Banco de dados', ['SQL', 'SQL Server', 'MySQL', 'HANA Cloud', 'HANA']],
  ['Arquitetura', ['Arquitetura de soluções', 'Regras de negócio', 'Integração de sistemas', 'Clean Core']],
  ['Integração', ['SAP Cloud Integration', 'API Management', 'Event Mesh', 'Cloud Connector', 'SOAManager', 'OData', 'REST', 'SOAP', 'Integration Suite', 'SAP Gateway', 'RFC', 'JSON']],
  ['Infraestrutura', ['SAP BTP', 'Cloud Foundry', 'Linux', 'ECC (on-premise)', 'Neo', 'SAP Mobile Services', 'S/4HANA', 'VPS (servidores virtuais)']],
  ['DevOps', ['CI/CD', 'GitHub', 'GitLab', 'Azure DevOps', 'Git', 'ChaRM']],
  ['Automação', ['Build Process Automation', 'Workflow Management', 'CI/CD', 'GitHub Actions']],
];

export const certificacoes = [
  {
    nome: 'SAP Certified Solution Architect, SAP BTP',
    emissor: 'SAP',
    descricao: 'Atesta a capacidade de atuar como arquiteto de soluções em SAP BTP: traduzir requisitos de negócio em um desenho técnico viável.',
    emitida: '30 jul 2026',
    validade: 'jul 2027',
    exame: 'P_BTPA',
    url: 'https://www.credly.com/badges/a8154fe3-a3db-46ba-875e-3f5579485dbf',
  },
  {
    nome: 'SAP Certified Joule Studio Developer',
    emissor: 'SAP',
    descricao: 'Valida os conhecimentos centrais do perfil de desenvolvedor Joule Studio para participar de um time de projeto com mentoria.',
    emitida: '24 dez 2026',
    validade: '25 dez 2027',
    exame: 'C_JSD',
    url: 'https://www.credly.com/badges/2dd9fbb3-29d5-4511-b29a-b24baa4eb295',
  },
  {
    nome: 'Hack2Build, 2º lugar',
    emissor: 'SAP',
    descricao: 'Registro do 2º lugar no hackathon da SAP, com a squad do CleanCo.',
    emitida: 'out 2024',
    url: 'https://www.credly.com/badges/a7096234-322e-4011-a220-ae23fb27f135',
  },
];

export const contato = {
  email: 'carlosed3578@gmail.com',
  whatsapp: '5511953505236', // só números, com 55 e DDD. Ex.: 5511999999999
  linkedin: 'https://www.linkedin.com/in/carlos-e-macedo/',
  github: 'https://github.com/carlos-e-macedo',
};
