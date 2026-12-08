// Conteúdo editável do portfólio.
// Para mudar textos das seções, edite o index.html; aqui ficam os dados usados pela lógica.

// Regiões da jornada, na ordem do percurso.
// `id` é o id da seção no HTML; `point` é a posição do marcador no mapa (coordenadas do SVG 1280 x 5900).
export const REGIONS = [
  { id: 'acampamento', name: 'Acampamento Inicial', point: [640, 820] },
  { id: 'vila', name: 'Vila de Origem', point: [358, 1500] },
  { id: 'biblioteca', name: 'Biblioteca Arcana', point: [922, 2250] },
  { id: 'fortaleza', name: 'Fortaleza dos Projetos', point: [384, 3100] },
  { id: 'treinamento', name: 'Campo de Treinamento', point: [896, 3950] },
  { id: 'guilda', name: 'Guilda dos Aventureiros', point: [384, 4650] },
  { id: 'porto', name: 'Porto de Destino', point: [768, 5400] }
];

// Habilidades exibidas na Biblioteca Arcana.
// `proj` indica onde a tecnologia foi usada (deixe vazio quando não se aplica).
export const SKILLS = [
  {
    title: 'Back-end',
    items: [
      { name: 'Python', desc: 'Linguagem do back-end dos sistemas da Defensoria.', proj: 'Visto em: Radar de Contratações e SOLAR' },
      { name: 'Django', desc: 'Framework web dos sistemas institucionais.', proj: 'Visto em: site institucional, SOLAR e Portal da Transparência' },
      { name: 'FastAPI', desc: 'Construção de APIs em Python.', proj: 'Visto em: Radar de Contratações' },
      { name: 'Java', desc: 'Desenvolvimento e manutenção de sistemas web.', proj: 'Visto em: site institucional e SOLAR' }
    ]
  },
  {
    title: 'Front-end',
    items: [
      { name: 'Next.js', desc: 'Interfaces web em React.', proj: 'Visto em: Radar de Contratações' },
      { name: 'TypeScript', desc: 'Tipagem no front-end.', proj: 'Visto em: Radar de Contratações' }
    ]
  },
  {
    title: 'Banco de dados',
    items: [
      { name: 'PostgreSQL', desc: 'Banco de dados relacional.', proj: 'Visto em: site institucional, Radar, SOLAR e Portal da Transparência' }
    ]
  },
  {
    title: 'Testes e qualidade',
    items: [
      { name: 'Cypress', desc: 'Testes automatizados de ponta a ponta.', proj: '' },
      { name: 'QA', desc: 'Garantia de qualidade e testes de software.', proj: '' }
    ]
  },
  {
    title: 'Ferramentas e redes',
    items: [
      { name: 'Git', desc: 'Controle de versão.', proj: '' },
      { name: 'Docker', desc: 'Contêineres para ambientes de desenvolvimento e execução.', proj: 'Visto em: SOLAR' },
      { name: 'Redes', desc: 'Redes de computadores.', proj: '' },
      { name: 'Cisco Packet Tracer', desc: 'Simulação de redes.', proj: '' }
    ]
  }
];
