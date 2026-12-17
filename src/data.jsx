import {
  FaHome,
  FaUser,
  FaEnvelopeOpen,
  FaBriefcase,
  FaCertificate,
  FaCode,
  FaGraduationCap,
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaLaravel,
  FaPhp,
  FaPython,
  FaRocket,
} from "react-icons/fa";
import { BiLogoJavascript, BiLogoMongodb } from "react-icons/bi";
import {
  SiAmazonaws,
  SiCloudflare,
  SiDocker,
  SiExpo,
  SiGoogle,
  SiGoogleads,
  SiGoogleplay,
  SiMeta,
  SiMysql,
  SiNextdotjs,
  SiReactquery,
  SiRedis,
  SiRedux,
  SiSass,
  SiTailwindcss,
  SiTypescript,
  SiVuedotjs,
} from "react-icons/si";
import {
  TbArrowsExchange,
  TbBrandReactNative,
  TbCloudUpload,
} from "react-icons/tb";

import Work1 from "./assets/MoviesLib.webp";
import Work2 from "./assets/ProjetoCosts.webp";
import Work3 from "./assets/AppsDiversos.webp";
import Work4 from "./assets/SecretWord.webp";
import Work5 from "./assets/MiniBlog.webp";
import Work6 from "./assets/ReactGram.webp";
import EntoeImg from "./assets/Entoe.webp";
import SiteLouvorImg from "./assets/SiteLouvor.webp";
import ConsultaNacionalImg from "./assets/ConsultaNacional.webp";
import IntimaLogo from "./assets/IntimaAI.webp";

import C1 from "./assets/C1.webp";
import C2 from "./assets/C2.webp";
import C3 from "./assets/C3.webp";
import C4 from "./assets/C4.webp";
import C5 from "./assets/C5.webp";
import C6 from "./assets/C6.webp";
import C7 from "./assets/C7.webp";
import C8 from "./assets/C8.webp";
import C9 from "./assets/C9.webp";
import C10 from "./assets/C10.webp";
import C11 from "./assets/C11.webp";

import Theme1 from "./assets/purple.webp";
import Theme2 from "./assets/red.webp";
import Theme3 from "./assets/blueviolet.webp";
import Theme4 from "./assets/blue.webp";
import Theme5 from "./assets/goldenrod.webp";
import Theme6 from "./assets/magenta.webp";
import Theme7 from "./assets/yellowgreen.webp";
import Theme8 from "./assets/orange.webp";
import Theme9 from "./assets/green.webp";
import Theme10 from "./assets/yellow.webp";

export const links = [
  {
    id: 1,
    name: "Início",
    icon: <FaHome className="nav_icon" aria-hidden="true" />,
    path: "#home",
  },

  {
    id: 2,
    name: "Sobre",
    icon: <FaUser className="nav_icon" aria-hidden="true" />,
    path: "#about",
  },

  {
    id: 3,
    name: "Experiência",
    icon: <FaBriefcase className="nav_icon" aria-hidden="true" />,
    path: "#experience",
  },

  {
    id: 4,
    name: "Projetos",
    icon: <FaCode className="nav_icon" aria-hidden="true" />,
    path: "#projects",
  },

  {
    id: 5,
    name: "Certificados",
    icon: <FaCertificate className="nav_icon" aria-hidden="true" />,
    path: "#certificates",
  },

  {
    id: 6,
    name: "Contato",
    icon: <FaEnvelopeOpen className="nav_icon" aria-hidden="true" />,
    path: "#contact",
  },
];

const getAge = (year, month, day) => {
  const today = new Date();
  let age = today.getFullYear() - year;
  const hasHadBirthday =
    today.getMonth() > month ||
    (today.getMonth() === month && today.getDate() >= day);

  if (!hasHadBirthday) {
    age--;
  }

  return age;
};

export const personalInfo = [
  {
    id: 1,
    title: "Nome: ",
    description: "Filipe",
  },

  {
    id: 2,
    title: "Sobrenome: ",
    description: "Miranda",
  },

  {
    id: 3,
    title: "Idade: ",
    description: `${getAge(2000, 11, 22)} anos`,
  },

  {
    id: 4,
    title: "Nacionalidade: ",
    description: "Brasileiro",
  },

  {
    id: 5,
    title: "Freelance: ",
    description: "Disponível",
  },

  {
    id: 6,
    title: "Celular: ",
    description: "(83) 98872-9338",
    link: "https://api.whatsapp.com/send/?phone=5583988729338&text&type=phone_number&app_absent=0",
  },

  {
    id: 10,
    title: "Linguagens: ",
    description: "Português (nativo), Inglês (Intermediário)",
  },
];

export const stats = [
  {
    id: 1,
    no: "3",
    label: "Anos de experiência",
    title:
      "Formado em Engenharia da Computação pelo IFPB e com quase 3 anos de atuação profissional Full-Stack, desenvolvendo aplicações web e mobile com Laravel, React e React Native.",
  },

  {
    id: 2,
    no: "10",
    label: "Projetos desenvolvidos",
    title:
      "Projetos profissionais, pessoais e de estudo, incluindo aplicações web, APIs e apps mobile disponíveis na seção de projetos.",
  },

  {
    id: 3,
    no: "11+",
    label: "Certificados e cursos",
    title:
      "Certificações em diferentes áreas, incluindo desenvolvimento web, análise de dados, gestão e postura profissional.",
  },
];

export const resume = [
  {
    id: 1,
    category: "experience",
    icon: <FaBriefcase aria-hidden="true" />,
    year: "Fev 2024 - Dez 2026",
    title: "Desenvolvedor de Software Júnior (Nível 3) <span> Atuk </span>",
    desc: "Desenvolvi aplicações Full-Stack para web e mobile com Laravel, React, React Native e TypeScript. Fui responsável técnico por um projeto, tomando decisões de arquitetura e de regras de negócio. Também atuei em integrações com APIs, MySQL, Redis, Docker e serviços externos.",
    file: {
      href: "/carta-recomendacao-atuk.pdf",
      label: "Ver carta de recomendação (PDF)",
    },
  },
  {
    id: 2,
    category: "experience",
    icon: <FaBriefcase aria-hidden="true" />,
    year: "2020 - 2021",
    title: "Atendente de Telemarketing <span> Orbitall by Stefanini </span>",
    desc: "Atuei no atendimento e suporte a clientes, desenvolvendo comunicação clara, escuta ativa e resolução de problemas — habilidades que hoje aplico na construção de soluções centradas no usuário.",
  },

  {
    id: 4,
    category: "education",
    icon: <FaGraduationCap aria-hidden="true" />,
    year: "2019 - 2024 · Concluído",
    title: "Engenharia da Computação <span> IFPB - Campina Grande</span>",
    desc: "Graduação com base sólida em algoritmos, estruturas de dados, arquitetura de computadores e engenharia de software, com foco em projetar soluções eficientes e resolver problemas complexos.",
  },

  {
    id: 5,
    category: "education",
    icon: <FaGraduationCap aria-hidden="true" />,
    year: "2006 - 2018",
    title: "Ensino Médio <span> Fundação Bradesco </span>",
    desc: "Formação geral que fortaleceu pensamento crítico, organização e resolução de problemas — uma base de disciplina e raciocínio lógico que carrego para a tecnologia.",
  },
];

export const certifieds = [
  {
    id: 1,
    title: "React do Zero a Maestria",
    img: C11,
  },
  {
    id: 2,
    title: "Scrum Fundamentals",
    img: C1,
  },

  {
    id: 3,
    title: "Microsoft Excel 2016 - Básico",
    img: C2,
  },

  {
    id: 4,
    title: "Postura e Imagem Profissional (PIP)",
    img: C5,
  },

  {
    id: 5,
    title: "Microsoft Word 2016 - Básico",
    img: C6,
  },

  {
    id: 6,
    title: "Omnistack",
    img: C3,
  },

  {
    id: 7,
    title: "Accenture Academy - Tech's Cool: Oracle BRM",
    img: C4,
  },

  {
    id: 8,
    title: "Fundamentos: dados, dados, em todos os lugares",
    img: C7,
  },

  {
    id: 9,
    title: "Fazer perguntas para tomar decisões com base em dados",
    img: C8,
  },

  {
    id: 10,
    title: "Preparar os Dados para Exploração",
    img: C9,
  },

  {
    id: 11,
    title: "Processar os dados para limpá-los",
    img: C10,
  },
];

export const skills = [
  {
    id: 1,
    title: "Linguagens",
    items: [
      {
        title: "JavaScript",
        icon: <BiLogoJavascript aria-hidden="true" />,
        percentage: 100,
      },
      {
        title: "TypeScript",
        icon: <SiTypescript aria-hidden="true" />,
        percentage: 100,
      },
      {
        title: "PHP",
        icon: <FaPhp aria-hidden="true" />,
        percentage: 80,
      },
      {
        title: "Python",
        icon: <FaPython aria-hidden="true" />,
        percentage: 50,
      },
    ],
  },

  {
    id: 2,
    title: "Web",
    items: [
      {
        title: "HTML",
        icon: <FaHtml5 aria-hidden="true" />,
        percentage: 100,
      },
      {
        title: "CSS",
        icon: <FaCss3Alt aria-hidden="true" />,
        percentage: 100,
      },
      {
        title: "Tailwind CSS",
        icon: <SiTailwindcss aria-hidden="true" />,
        percentage: 100,
      },
      {
        title: "Sass / SCSS",
        icon: <SiSass aria-hidden="true" />,
        percentage: 100,
      },
    ],
  },

  {
    id: 3,
    title: "Frameworks & Bibliotecas",
    items: [
      {
        title: "React",
        icon: <FaReact aria-hidden="true" />,
        percentage: 100,
      },
      {
        title: "Next.js",
        icon: <SiNextdotjs aria-hidden="true" />,
        percentage: 70,
      },
      {
        title: "React Native",
        icon: <TbBrandReactNative aria-hidden="true" />,
        percentage: 90,
      },
      {
        title: "Expo",
        icon: <SiExpo aria-hidden="true" />,
        percentage: 85,
      },
      {
        title: "Vue",
        icon: <SiVuedotjs aria-hidden="true" />,
        percentage: 85,
      },
      {
        title: "Redux",
        icon: <SiRedux aria-hidden="true" />,
        percentage: 75,
      },
      {
        title: "React Query",
        icon: <SiReactquery aria-hidden="true" />,
        percentage: 80,
      },
      {
        title: "Laravel",
        icon: <FaLaravel aria-hidden="true" />,
        percentage: 90,
      },
    ],
  },

  {
    id: 4,
    title: "Infra & Integrações",
    items: [
      {
        title: "Inertia.js",
        icon: <TbArrowsExchange aria-hidden="true" />,
        percentage: 80,
      },
      {
        title: "Docker",
        icon: <SiDocker aria-hidden="true" />,
        percentage: 75,
      },
      {
        title: "AWS S3",
        icon: <SiAmazonaws aria-hidden="true" />,
        percentage: 70,
      },
      {
        title: "Cloudflare R2",
        icon: <SiCloudflare aria-hidden="true" />,
        percentage: 70,
      },
      {
        title: "Google OAuth",
        icon: <SiGoogle aria-hidden="true" />,
        percentage: 75,
      },
      {
        title: "Play Billing",
        icon: <SiGoogleplay aria-hidden="true" />,
        percentage: 70,
      },
      {
        title: "Deploy",
        icon: <TbCloudUpload aria-hidden="true" />,
        percentage: 65,
      },
    ],
  },

  {
    id: 5,
    title: "Dados",
    items: [
      {
        title: "MySQL",
        icon: <SiMysql aria-hidden="true" />,
        percentage: 90,
      },
      {
        title: "Redis",
        icon: <SiRedis aria-hidden="true" />,
        percentage: 80,
      },
      {
        title: "MongoDB",
        icon: <BiLogoMongodb aria-hidden="true" />,
        percentage: 50,
      },
    ],
  },

  {
    id: 6,
    title: "Marketing & Tráfego Pago",
    items: [
      {
        title: "Google Ads",
        icon: <SiGoogleads aria-hidden="true" />,
        percentage: 90,
      },
      {
        title: "Meta Ads",
        icon: <SiMeta aria-hidden="true" />,
        percentage: 80,
      },
    ],
  },
];

export const projectGroups = [
  {
    id: "work",
    title: "Trabalho",
    subtitle: "Projetos em que atuei profissionalmente na Atuk.",
    icon: <FaBriefcase aria-hidden="true" />,
    items: [
      {
        id: 1,
        title: "Intima.ai",
        badge: "Atuk",
        description:
          "Plataforma de automação processual para escritórios de advocacia.",
        techs: [
          "Vue",
          "Laravel",
          "Tailwind CSS",
          "MySQL",
          "Redis",
          "AWS S3",
          "Docker",
        ],
        logo: IntimaLogo,
        site: "https://intima.ai",
        siteLabel: "intima.ai",
      },
      {
        id: 2,
        title: "Consulta Nacional",
        badge: "Atuk",
        description:
          "Plataforma para consulta de dados públicos de pessoas e empresas em todo o país.",
        techs: [
          "Laravel",
          "React",
          "TypeScript",
          "SCSS",
          "Google OAuth",
          "MySQL",
          "Redis",
          "AWS S3",
          "Docker",
        ],
        img: ConsultaNacionalImg,
        site: "https://consultanacional.app",
        siteLabel: "consultanacional.app",
      },
    ],
  },
  {
    id: "personal",
    title: "Pessoais",
    subtitle: "Projetos autorais mais robustos.",
    icon: <FaRocket aria-hidden="true" />,
    items: [
      {
        id: 3,
        title: "Entoe",
        badge: "Full-Stack",
        description:
          "Aplicativo web e mobile para organizar equipes de louvor: escalas, repertórios, cifras e ensaios.",
        techs: [
          "Laravel",
          "Inertia.js",
          "React",
          "React Native",
          "Expo",
          "TypeScript",
          "Tailwind CSS",
          "Google OAuth",
          "Google Play Billing",
          "MySQL",
          "Redis",
          "Docker",
          "Coolify",
        ],
        img: EntoeImg,
        site: "https://entoe.com.br",
        siteLabel: "entoe.com.br",
      },
      {
        id: 10,
        title: "Site Louvor",
        badge: "Full-Stack",
        description:
          "Projeto pessoal para o grupo de louvor da igreja local, com hinos, cifras interativas, diagramas de acordes e vozes de harmonia.",
        techs: [
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "React Query",
          "Laravel",
          "PostgreSQL",
          "AWS S3",
          "Docker",
          "Filament",
        ],
        img: SiteLouvorImg,
        site: "https://site-louvor-ipa.vercel.app",
        siteLabel: "Acessar site",
        github: "https://github.com/FilipeMiranda22/site-louvor-ipa",
      },
    ],
  },
  {
    id: "study",
    title: "Estudo",
    subtitle: "Projetos desenvolvidos em cursos e práticas de programação.",
    icon: <FaGraduationCap aria-hidden="true" />,
    items: [
      {
        id: 4,
        img: Work1,
        title: "MoviesLib",
        description:
          "Biblioteca de filmes integrada à API do TMDB, com avaliações e detalhes de cada título.",
        techs: ["React", "JavaScript", "CSS", "TMDB API"],
        site: "https://movies-lib-alpha.vercel.app",
        github: "https://github.com/FilipeMiranda22/MoviesLib",
      },
      {
        id: 5,
        img: Work2,
        title: "Projeto Costs",
        description:
          "Gerenciador de projetos com operações CRUD e regras de negócio, desenvolvido em React.",
        techs: ["React", "CSS", "json-server"],
        site: "https://projeto-costs-react-theta.vercel.app",
        github: "https://github.com/FilipeMiranda22/projeto-costs-react",
      },
      {
        id: 6,
        img: Work3,
        title: "Apps Diversos - 3 em 1",
        description:
          "Três aplicativos em React: conversor de números, Jogo da Vida de Conway e calculadora de restaurante.",
        techs: ["React", "JavaScript"],
        site: "https://rota-das-oficinas-teste.vercel.app",
        github: "https://github.com/FilipeMiranda22/rota_das_oficinas-teste",
      },
      {
        id: 7,
        img: Work4,
        title: "Secret Word",
        description:
          "Jogo de adivinhação de palavras em React, com letras, dicas e tentativas.",
        techs: ["React", "JavaScript", "CSS"],
        site: "https://secret-word-amber-mu.vercel.app",
        github: "https://github.com/FilipeMiranda22/secret_word",
      },
      {
        id: 8,
        img: Work5,
        title: "Mini Blog",
        description:
          "Blog com cadastro, login e publicação de posts com imagens, usando Firebase e React.",
        techs: ["React", "Firebase", "Context API", "JavaScript"],
        site: "https://mini-blog-reactjs.vercel.app",
        github: "https://github.com/FilipeMiranda22/mini_blog",
      },
      {
        id: 9,
        img: Work6,
        title: "ReactGram",
        description:
          "Rede social inspirada no Instagram, com posts, curtidas, comentários e autenticação.",
        techs: ["React", "Node.js", "Express", "Redux", "Context API"],
        site: "https://reactgram-app.vercel.app",
        github: "https://github.com/FilipeMiranda22/ReactGram",
      },
    ],
  },
];

export const themes = [
  {
    id: 1,
    name: "Roxo",
    img: Theme1,
    color: "hsl(252, 35%, 51%)",
    darkColor: "hsl(252, 35%, 41%)",
  },

  {
    id: 2,
    name: "Vermelho",
    img: Theme2,
    color: "hsl(4, 93%, 54%)",
    darkColor: "hsl(4, 93%, 44%)",
  },

  {
    id: 3,
    name: "Violeta",
    img: Theme3,
    color: "hsl(271, 76%, 53%)",
    darkColor: "hsl(271, 76%, 43%)",
  },

  {
    id: 4,
    name: "Azul",
    img: Theme4,
    color: "hsl(225, 73%, 57%)",
    darkColor: "hsl(225, 73%, 47%)",
  },

  {
    id: 5,
    name: "Dourado",
    img: Theme5,
    color: "hsl(43, 74%, 49%)",
    darkColor: "hsl(43, 74%, 39%)",
  },

  {
    id: 6,
    name: "Rosa",
    img: Theme6,
    color: "hsl(339, 81%, 66%)",
    darkColor: "hsl(339, 81%, 56%)",
  },

  {
    id: 7,
    name: "Verde-limão",
    img: Theme7,
    color: "hsl(80, 61%, 50%)",
    darkColor: "hsl(80, 61%, 40%)",
  },

  {
    id: 8,
    name: "Laranja",
    img: Theme8,
    color: "hsl(19, 96%, 52%)",
    darkColor: "hsl(19, 96%, 42%)",
  },

  {
    id: 9,
    name: "Verde",
    img: Theme9,
    color: "hsl(88, 65%, 43%)",
    darkColor: "hsl(88, 65%, 33%)",
  },

  {
    id: 10,
    name: "Amarelo",
    img: Theme10,
    color: "hsl(42, 100%, 50%)",
    darkColor: "hsl(42, 100%, 40%)",
  },
];
