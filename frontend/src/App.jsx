
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CloudSun,
  Globe2,
  Leaf,
  LineChart,
  Map,
  MapPin,
  Menu,
  Search,
  Send,
  ShieldCheck,
  Sprout,
  Tractor,
  TrendingUp,
  Users,
  X,
  Wheat,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import "./App.css";

const API_BASE =
  import.meta.env.VITE_API_URL || "https://cerealintelligence.onrender.com";


const IMAGE_FALLBACK =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 760">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#eef5e9"/>
          <stop offset="100%" stop-color="#d9e8d2"/>
        </linearGradient>
        <linearGradient id="field" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#8fbd76"/>
          <stop offset="100%" stop-color="#3f7b46"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="760" fill="url(#bg)"/>
      <circle cx="1010" cy="125" r="72" fill="#d5e6c9"/>
      <path d="M0 390 C180 315 300 350 470 390 S780 455 1200 330 V760 H0Z" fill="#b4d29d"/>
      <path d="M0 490 C180 410 340 475 530 510 S900 520 1200 420 V760 H0Z" fill="url(#field)"/>
      <path d="M0 590 C220 515 390 590 600 625 S970 620 1200 540" fill="none" stroke="#d4e6bd" stroke-width="10" opacity=".5"/>
      <text x="600" y="280" text-anchor="middle" font-family="Arial, sans-serif" font-size="58" font-weight="700" fill="#174d2d">Agro Bussiness</text>
      <text x="600" y="345" text-anchor="middle" font-family="Arial, sans-serif" font-size="25" fill="#52745b">Inteligência que gera valor</text>
    </svg>
  `);

function createCropImage(crop, accent = "#2f7042") {
  const safeCrop = String(crop || "Agro");
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f2f7ed"/>
          <stop offset="100%" stop-color="#d9e9d1"/>
        </linearGradient>
        <linearGradient id="soil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#6f9c59"/>
          <stop offset="100%" stop-color="#2e633d"/>
        </linearGradient>
      </defs>
      <rect width="900" height="600" fill="url(#sky)"/>
      <circle cx="760" cy="100" r="52" fill="#d5e7c8"/>
      <path d="M0 330 C130 275 240 305 360 345 S650 395 900 300 V600 H0Z" fill="url(#soil)"/>
      <path d="M0 420 C170 350 310 430 470 445 S740 445 900 385" fill="none" stroke="#b8d49f" stroke-width="12" opacity=".55"/>
      <g fill="${accent}" opacity=".95">
        <path d="M125 360 C120 300 122 245 130 180 C139 245 142 300 135 360Z"/>
        <path d="M205 380 C200 310 202 245 211 165 C220 250 223 315 216 380Z"/>
        <path d="M300 400 C295 320 298 250 307 175 C316 260 319 325 312 400Z"/>
        <path d="M405 420 C400 330 404 255 413 165 C422 265 425 345 418 420Z"/>
        <path d="M525 430 C520 340 524 265 533 190 C542 280 545 350 538 430Z"/>
        <path d="M650 420 C645 330 649 250 658 170 C667 260 670 335 663 420Z"/>
      </g>
      <g fill="#f7fbf3">
        <circle cx="130" cy="180" r="10"/><circle cx="211" cy="165" r="10"/>
        <circle cx="307" cy="175" r="10"/><circle cx="413" cy="165" r="10"/>
        <circle cx="533" cy="190" r="10"/><circle cx="658" cy="170" r="10"/>
      </g>
      <rect x="52" y="48" width="265" height="72" rx="36" fill="#ffffff" opacity=".94"/>
      <text x="184" y="94" text-anchor="middle" font-family="Arial, sans-serif" font-size="30" font-weight="700" fill="#174d2d">${safeCrop}</text>
      <text x="55" y="555" font-family="Arial, sans-serif" font-size="18" font-weight="700" fill="#ffffff" opacity=".9">PRODUÇÃO AGRÍCOLA · MOÇAMBIQUE</text>
    </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const CROP_IMAGE_SOURCES = {
  // Imagens reais e estáveis — Pexels
  Milho:
    "https://images.pexels.com/photos/3066814/pexels-photo-3066814.jpeg?auto=compress&cs=tinysrgb&w=1200",
  Arroz:
    "https://images.pexels.com/photos/2172950/pexels-photo-2172950.jpeg?auto=compress&cs=tinysrgb&w=1200",
  Soja:
    "https://images.pexels.com/photos/38740391/pexels-photo-38740391.jpeg?auto=compress&cs=tinysrgb&w=1200",
  Sorgo:
    "https://images.pexels.com/photos/14998444/pexels-photo-14998444.jpeg?auto=compress&cs=tinysrgb&w=1200",
  Trigo:
    "https://images.pexels.com/photos/5452386/pexels-photo-5452386.jpeg?auto=compress&cs=tinysrgb&w=1200",
};

const CROP_IMAGES = Object.fromEntries(
  Object.entries(CROP_IMAGE_SOURCES).map(([crop, source]) => [crop, source])
);

const ARTICLE_IMAGES = {
  "milho-oportunidades-norte": CROP_IMAGES.Milho,
  "arroz-produtividade": CROP_IMAGES.Arroz,
  "ia-no-agro":
    "https://images.pexels.com/photos/11405347/pexels-photo-11405347.jpeg?auto=compress&cs=tinysrgb&w=1400",
};

const AGRO_LANDSCAPE_IMAGE =
  "https://images.pexels.com/photos/5452386/pexels-photo-5452386.jpeg?auto=compress&cs=tinysrgb&w=1800";

function getCropImage(crop) {
  return CROP_IMAGES[crop] || IMAGE_FALLBACK;
}

function getCropFallback(crop) {
  const accents = {
    Milho: "#d9a72c",
    Arroz: "#7aa65a",
    Soja: "#638d46",
    Sorgo: "#9a6b35",
    Trigo: "#b58b37",
  };
  return createCropImage(crop, accents[crop] || "#4f8a50");
}

function getArticleImage(article) {
  return ARTICLE_IMAGES[article?.id] || AGRO_LANDSCAPE_IMAGE;
}

function handleImageError(event) {
  if (event.currentTarget.dataset.fallbackApplied) return;
  event.currentTarget.dataset.fallbackApplied = "true";
  const crop = event.currentTarget.dataset.crop;
  event.currentTarget.src = crop ? getCropFallback(crop) : IMAGE_FALLBACK;
}
const FALLBACK_OPPORTUNITIES = [
  {
    id: 1,
    crop: "Milho",
    province: "Nampula",
    status: "ALTO POTENCIAL",
    statusType: "high",
    production: "5.000 t",
    price: "18.500 MT/t",
    trend: "+12,4%",
    image:
      getCropImage("Milho"),
  },
  {
    id: 2,
    crop: "Arroz",
    province: "Zambézia",
    status: "ALTO POTENCIAL",
    statusType: "high",
    production: "4.500 t",
    price: "31.200 MT/t",
    trend: "+8,7%",
    image:
      getCropImage("Arroz"),
  },
  {
    id: 3,
    crop: "Soja",
    province: "Tete",
    status: "MÉDIO POTENCIAL",
    statusType: "medium",
    production: "3.200 t",
    price: "28.700 MT/t",
    trend: "+5,3%",
    image:
      getCropImage("Soja"),
  },
  {
    id: 4,
    crop: "Sorgo",
    province: "Manica",
    status: "ALTO POTENCIAL",
    statusType: "high",
    production: "2.800 t",
    price: "16.900 MT/t",
    trend: "+10,1%",
    image:
      getCropImage("Sorgo"),
  },
  {
    id: 5,
    crop: "Trigo",
    province: "Cabo Delgado",
    status: "EM CRESCIMENTO",
    statusType: "growth",
    production: "1.900 t",
    price: "22.400 MT/t",
    trend: "+15,6%",
    image:
      getCropImage("Trigo"),
  },
];

const PROVINCES = [
  {
    name: "Niassa",
    x: 49,
    y: 14,
    opportunities: 11,
    potential: "Alto",
    crop: "Milho",
  },
  {
    name: "Cabo Delgado",
    x: 76,
    y: 16,
    opportunities: 14,
    potential: "Muito alto",
    crop: "Milho",
  },
  {
    name: "Nampula",
    x: 72,
    y: 29,
    opportunities: 23,
    potential: "Muito alto",
    crop: "Milho",
  },
  {
    name: "Tete",
    x: 43,
    y: 36,
    opportunities: 17,
    potential: "Alto",
    crop: "Soja",
  },
  {
    name: "Zambézia",
    x: 60,
    y: 43,
    opportunities: 21,
    potential: "Muito alto",
    crop: "Arroz",
  },
  {
    name: "Manica",
    x: 42,
    y: 56,
    opportunities: 13,
    potential: "Alto",
    crop: "Sorgo",
  },
  {
    name: "Sofala",
    x: 60,
    y: 58,
    opportunities: 16,
    potential: "Alto",
    crop: "Arroz",
  },
  {
    name: "Inhambane",
    x: 65,
    y: 72,
    opportunities: 9,
    potential: "Médio",
    crop: "Milho",
  },
  {
    name: "Gaza",
    x: 46,
    y: 78,
    opportunities: 8,
    potential: "Médio",
    crop: "Sorgo",
  },
  {
    name: "Maputo",
    x: 53,
    y: 91,
    opportunities: 7,
    potential: "Médio",
    crop: "Milho",
  },
];

const NEWS = [
  {
    id: "milho-oportunidades-norte",
    category: "MERCADO",
    date: "24 AGO 2026",
    title: "Mercado de milho apresenta novas oportunidades no norte",
    image: getArticleImage({ id: "milho-oportunidades-norte" }),
    excerpt: "A procura por milho e os sinais de mercado nas províncias do norte abrem espaço para decisões mais informadas sobre produção, compra e comercialização.",
    paragraphs: [
      "O mercado de milho continua a merecer atenção de produtores, comerciantes e investidores que procuram identificar regiões com melhor combinação entre produção, procura e capacidade de escoamento.",
      "No norte de Moçambique, a leitura conjunta destes factores pode ajudar a distinguir oportunidades de curto prazo de investimentos que exigem maior capacidade de armazenamento, transporte ou financiamento.",
      "Antes de avançar, é importante confirmar preços praticados localmente, disponibilidade de produto, custos logísticos e condições de comercialização. O Cereal AI pode apoiar esta análise com os dados disponíveis na plataforma."
    ],
    tags: ["Milho", "Mercado", "Norte de Moçambique"]
  },
  {
    id: "arroz-produtividade",
    category: "PRODUÇÃO",
    date: "22 AGO 2026",
    title: "Boas práticas para aumentar a produtividade do arroz",
    image: getArticleImage({ id: "arroz-produtividade" }),
    excerpt: "A produtividade do arroz depende de escolhas técnicas, gestão da água, qualidade das sementes e acompanhamento adequado do ciclo produtivo.",
    paragraphs: [
      "Melhorar a produtividade começa por compreender as condições da área de produção e escolher práticas adequadas ao solo, à disponibilidade de água e ao calendário agrícola.",
      "A qualidade das sementes, o estabelecimento uniforme da cultura, o controlo de infestantes e o acompanhamento nutricional são factores que podem influenciar directamente o resultado da campanha.",
      "Para transformar uma boa prática numa decisão de negócio, também é necessário comparar o potencial produtivo com os custos de produção e com o preço esperado de comercialização."
    ],
    tags: ["Arroz", "Produtividade", "Produção"]
  },
  {
    id: "ia-no-agro",
    category: "TECNOLOGIA",
    date: "20 AGO 2026",
    title: "Como a inteligência artificial está a transformar o agro",
    image: getArticleImage({ id: "ia-no-agro" }),
    excerpt: "A inteligência artificial pode transformar dados agrícolas dispersos em informação útil para comparar culturas, regiões, mercados e riscos.",
    paragraphs: [
      "A inteligência artificial ganha valor no agro quando ajuda a organizar informação e a responder a perguntas que seriam demoradas de analisar manualmente.",
      "Uma plataforma agrícola pode cruzar dados sobre culturas, províncias, produção e mercado para apresentar sinais que apoiem decisões de produtores, cooperativas e investidores.",
      "A tecnologia não substitui a validação no terreno. O melhor uso da IA é combinar análise rápida com dados confiáveis, conhecimento local e uma avaliação cuidadosa dos riscos."
    ],
    tags: ["Inteligência Artificial", "Tecnologia", "Agro"]
  }
];


const FINAL_UI_STYLES = `
  .province-selector {
    position: relative !important;
    overflow: visible !important;
  }

  .province-selector-trigger {
    width: 100%;
    min-height: 64px;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 14px;
    border: 1px solid #dbe5d6;
    border-radius: 16px;
    background: rgba(255,255,255,.96);
    color: #173a26;
    cursor: pointer;
    text-align: left;
    box-shadow: 0 8px 24px rgba(23,58,38,.06);
    transition: border-color .2s ease, box-shadow .2s ease, transform .2s ease;
  }

  .province-selector-trigger:hover,
  .province-selector.is-open .province-selector-trigger {
    border-color: #8eaf8a;
    box-shadow: 0 12px 28px rgba(23,58,38,.11);
    transform: translateY(-1px);
  }

  .province-selector-leading {
    width: 38px;
    height: 38px;
    flex: 0 0 38px;
    display: grid;
    place-items: center;
    border-radius: 12px;
    background: #edf5e9;
    color: #27643b;
  }

  .province-selector-value {
    min-width: 0;
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .province-selector-value small {
    color: #7a897e;
    font-size: 10px;
    line-height: 1.1;
    letter-spacing: .04em;
  }

  .province-selector-value strong {
    color: #173a26;
    font-size: 15px;
    line-height: 1.25;
  }

  .province-selector-chevron {
    flex: 0 0 auto;
    color: #4f6f59;
    transition: transform .2s ease;
  }

  .province-selector.is-open .province-selector-chevron {
    transform: rotate(180deg);
  }

  .province-dropdown-menu {
    position: absolute;
    left: 0;
    right: 0;
    top: calc(100% + 10px);
    z-index: 100;
    padding: 8px;
    border: 1px solid #dbe5d6;
    border-radius: 18px;
    background: rgba(255,255,255,.98);
    box-shadow: 0 20px 50px rgba(18,55,31,.16);
    backdrop-filter: blur(16px);
    max-height: 330px;
    overflow-y: auto;
    animation: provinceDropdownIn .16s ease-out;
  }

  .province-dropdown-label {
    padding: 8px 10px 7px;
    color: #8a968d;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: .08em;
    text-transform: uppercase;
  }

  .province-dropdown-option {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 52px;
    padding: 8px 10px;
    border: 0;
    border-radius: 12px;
    background: transparent;
    color: #173a26;
    cursor: pointer;
    text-align: left;
    transition: background .16s ease, transform .16s ease;
  }

  .province-dropdown-option:hover {
    background: #f2f7ef;
    transform: translateX(2px);
  }

  .province-dropdown-option.selected {
    background: #edf5e9;
  }

  .province-option-icon {
    width: 30px;
    height: 30px;
    flex: 0 0 30px;
    display: grid;
    place-items: center;
    border-radius: 9px;
    background: #f5f8f3;
    color: #347246;
  }

  .province-dropdown-option > span:nth-child(2) {
    min-width: 0;
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .province-dropdown-option strong {
    font-size: 13px;
    line-height: 1.2;
  }

  .province-dropdown-option small {
    color: #829087;
    font-size: 10px;
    line-height: 1.2;
  }

  .province-dropdown-option > svg {
    color: #2d7041;
    flex: 0 0 auto;
  }

  .crop-photo {
    display: block !important;
    object-fit: cover !important;
    object-position: center !important;
    overflow: hidden;
  }

  .recent-opportunity img,
  .all-opportunity-item img {
    object-fit: cover;
    object-position: center;
    background: #edf5e9;
  }

  @keyframes provinceDropdownIn {
    from {
      opacity: 0;
      transform: translateY(-5px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* =========================================================
     EXPERIÊNCIA "VER TODAS" — GALERIA VISUAL DE OPORTUNIDADES
     ========================================================= */

  .section-action-button,
  .card-heading-action {
    border: 1px solid #d5e3d0 !important;
    background: linear-gradient(135deg, #ffffff 0%, #f2f8ef 100%) !important;
    color: #1f6339 !important;
    box-shadow: 0 7px 20px rgba(31, 99, 57, .08);
    font-weight: 800 !important;
    transition: transform .2s ease, box-shadow .2s ease, border-color .2s ease !important;
  }

  .section-action-button {
    min-height: 44px;
    padding: 0 16px !important;
    border-radius: 13px !important;
    display: inline-flex !important;
    align-items: center;
    gap: 8px;
  }

  .card-heading-action {
    min-height: 36px;
    padding: 0 11px !important;
    border-radius: 11px !important;
    display: inline-flex !important;
    align-items: center;
    gap: 5px;
  }

  .section-action-button:hover,
  .card-heading-action:hover {
    transform: translateY(-2px);
    border-color: #a9c8a3 !important;
    box-shadow: 0 12px 26px rgba(31, 99, 57, .14);
  }

  .all-opportunities-backdrop {
    padding: 24px !important;
    background:
      radial-gradient(circle at 20% 10%, rgba(93, 143, 76, .16), transparent 28%),
      radial-gradient(circle at 80% 90%, rgba(32, 86, 51, .14), transparent 30%),
      rgba(9, 29, 17, .68) !important;
    backdrop-filter: blur(10px);
  }

  .all-opportunities-modal {
    width: min(1120px, 100%);
    max-height: min(900px, calc(100vh - 48px));
    overflow: hidden;
    padding: 0 !important;
    border: 1px solid rgba(255,255,255,.7);
    border-radius: 30px !important;
    background: #f8fbf6 !important;
    box-shadow: 0 34px 100px rgba(5, 29, 15, .30);
    animation: allOpportunitiesIn .28s cubic-bezier(.2,.8,.2,1);
  }

  .all-opportunities-hero {
    position: relative;
    min-height: 275px;
    overflow: hidden;
  }

  .all-opportunities-hero-image {
    position: relative;
    height: 275px;
    overflow: hidden;
    background: #214d2d;
  }

  .all-opportunities-hero-image > img {
    width: 100%;
    height: 100%;
    display: block;
    object-fit: cover;
    transform: scale(1.02);
  }

  .all-opportunities-hero-overlay {
    position: absolute;
    inset: 0;
    background:
      linear-gradient(90deg, rgba(8, 43, 23, .92) 0%, rgba(10, 55, 28, .67) 48%, rgba(10, 48, 26, .24) 100%),
      linear-gradient(0deg, rgba(8, 39, 21, .54), transparent 60%);
  }

  .all-opportunities-hero-content {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 34px 44px;
    max-width: 700px;
    color: #fff;
  }

  .all-opportunities-kicker {
    width: fit-content;
    display: inline-flex;
    align-items: center;
    gap: 7px;
    margin-bottom: 12px;
    padding: 7px 10px;
    border: 1px solid rgba(255,255,255,.22);
    border-radius: 999px;
    background: rgba(255,255,255,.12);
    color: #eaf7e5;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: .1em;
  }

  .all-opportunities-hero-content h2 {
    margin: 0 0 8px;
    color: #fff;
    font-size: clamp(32px, 4vw, 48px);
    line-height: 1.02;
    letter-spacing: -.035em;
  }

  .all-opportunities-hero-content p {
    max-width: 610px;
    margin: 0;
    color: rgba(255,255,255,.86);
    font-size: 14px;
    line-height: 1.65;
  }

  .all-opportunities-hero-stats {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 20px;
  }

  .all-opportunities-hero-stats span {
    display: inline-flex;
    align-items: baseline;
    gap: 6px;
    padding: 8px 11px;
    border: 1px solid rgba(255,255,255,.18);
    border-radius: 10px;
    background: rgba(255,255,255,.10);
    color: rgba(255,255,255,.76);
    font-size: 10px;
  }

  .all-opportunities-hero-stats strong {
    color: #fff;
    font-size: 15px;
  }

  .all-opportunities-close {
    position: absolute !important;
    top: 18px;
    right: 18px;
    z-index: 4;
    width: 42px;
    height: 42px;
    display: grid !important;
    place-items: center;
    border: 1px solid rgba(255,255,255,.28) !important;
    border-radius: 13px !important;
    background: rgba(7, 40, 21, .42) !important;
    color: #fff !important;
    backdrop-filter: blur(10px);
  }

  .all-opportunities-close:hover {
    background: rgba(255,255,255,.18) !important;
    transform: rotate(3deg) scale(1.04);
  }

  .all-opportunities-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
    padding: 20px 28px 16px;
    border-bottom: 1px solid #e3ece0;
    background: #fbfdf9;
  }

  .all-opportunities-toolbar > div:first-child {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  .all-opportunities-toolbar strong {
    color: #173a26;
    font-size: 17px;
  }

  .all-opportunities-toolbar small {
    color: #7c8b81;
    font-size: 11px;
  }

  .all-opportunities-toolbar .section-label {
    margin-bottom: 1px;
  }

  .all-opportunities-toolbar-search {
    width: min(330px, 100%);
    min-height: 42px;
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 0 13px;
    border: 1px solid #dce7d9;
    border-radius: 12px;
    background: #fff;
    color: #65806c;
    box-shadow: 0 5px 16px rgba(24, 65, 37, .05);
  }

  .all-opportunities-toolbar-search input {
    width: 100%;
    min-width: 0;
    border: 0;
    outline: 0;
    background: transparent;
    color: #173a26;
    font: inherit;
    font-size: 12px;
  }

  .all-opportunities-toolbar-search input::placeholder {
    color: #9aa79e;
  }

  .all-opportunities-list {
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
    padding: 22px 28px 30px !important;
    max-height: calc(min(900px, 100vh - 48px) - 370px);
    overflow-y: auto !important;
    background:
      radial-gradient(circle at 100% 0%, rgba(215, 231, 207, .35), transparent 28%),
      #f8fbf6;
  }

  .all-opportunity-card {
    min-width: 0;
    overflow: hidden;
    padding: 0 !important;
    border: 1px solid #e0e9dd !important;
    border-radius: 19px !important;
    background: #fff !important;
    color: #173a26 !important;
    text-align: left !important;
    cursor: pointer;
    box-shadow: 0 7px 20px rgba(23, 58, 38, .06);
    transition: transform .22s ease, box-shadow .22s ease, border-color .22s ease;
  }

  .all-opportunity-card:hover {
    transform: translateY(-5px);
    border-color: #b8cfb2 !important;
    box-shadow: 0 18px 34px rgba(23, 58, 38, .13);
  }

  .all-opportunity-image {
    position: relative;
    height: 166px;
    overflow: hidden;
    background: #eaf3e6;
  }

  .all-opportunity-image img {
    width: 100%;
    height: 100%;
    display: block;
    object-fit: cover;
    transition: transform .35s ease;
  }

  .all-opportunity-card:hover .all-opportunity-image img {
    transform: scale(1.055);
  }

  .all-opportunity-status {
    position: absolute;
    top: 12px;
    left: 12px;
    padding: 6px 8px;
    border-radius: 8px;
    background: rgba(255,255,255,.93);
    box-shadow: 0 5px 13px rgba(15, 45, 24, .10);
    font-size: 9px;
    font-weight: 900;
    letter-spacing: .03em;
  }

  .all-opportunity-status.high {
    color: #23673a;
  }

  .all-opportunity-status.medium {
    color: #876a1b;
  }

  .all-opportunity-status.growth {
    color: #7b5b28;
  }

  .all-opportunity-image-label {
    position: absolute;
    right: 11px;
    bottom: 10px;
    padding: 6px 9px;
    border-radius: 9px;
    background: rgba(16, 55, 30, .72);
    color: #fff;
    font-size: 10px;
    font-weight: 800;
    backdrop-filter: blur(6px);
  }

  .all-opportunity-card-body {
    padding: 15px 16px 14px;
  }

  .all-opportunity-card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    color: #789080;
    font-size: 10px;
  }

  .all-opportunity-card-top span {
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }

  .all-opportunity-card-top > svg {
    color: #438052;
    transition: transform .2s ease;
  }

  .all-opportunity-card:hover .all-opportunity-card-top > svg {
    transform: translate(2px, -2px);
  }

  .all-opportunity-card h3 {
    margin: 8px 0 13px;
    color: #173a26;
    font-size: 17px;
    line-height: 1.2;
    letter-spacing: -.02em;
  }

  .all-opportunity-data {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 7px;
  }

  .all-opportunity-data > div {
    padding: 9px 8px;
    border: 1px solid #e8eee5;
    border-radius: 10px;
    background: #f8fbf7;
  }

  .all-opportunity-data span {
    display: block;
    margin-bottom: 3px;
    color: #8a978e;
    font-size: 8px;
    text-transform: uppercase;
    letter-spacing: .06em;
  }

  .all-opportunity-data strong {
    display: block;
    color: #255f38;
    font-size: 10px;
    line-height: 1.2;
  }

  .all-opportunity-card-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-top: 13px;
    padding-top: 11px;
    border-top: 1px solid #edf1eb;
  }

  .all-opportunity-card-footer span {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    color: #89958d;
    font-size: 9px;
  }

  .all-opportunity-card-footer b {
    color: #2c7042;
    font-size: 9px;
    white-space: nowrap;
  }

  .all-opportunities-empty {
    grid-column: 1 / -1;
    min-height: 250px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 7px;
    color: #708078;
    text-align: center;
  }

  .all-opportunities-empty > svg {
    width: 46px;
    height: 46px;
    padding: 12px;
    border-radius: 14px;
    background: #edf5e9;
    color: #3b784b;
  }

  .all-opportunities-empty strong {
    color: #244e32;
    font-size: 16px;
  }

  .all-opportunities-empty p {
    margin: 0 0 8px;
    color: #87938c;
    font-size: 11px;
  }

  @keyframes allOpportunitiesIn {
    from {
      opacity: 0;
      transform: translateY(16px) scale(.985);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  @media (max-width: 920px) {
    .all-opportunities-list {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .all-opportunities-hero-content {
      padding: 30px;
    }
  }

  /* RESTAURAÇÃO VISUAL — IMAGENS, BOTÃO VOLTAR E MERCADO */
  .hero-photo {
    background-size: cover !important;
    background-position: center !important;
  }

  .all-opportunities-hero-image,
  .all-opportunity-image {
    background-size: cover !important;
    background-position: center !important;
    background-repeat: no-repeat !important;
  }

  .all-opportunities-hero-image > img,
  .all-opportunity-image > img {
    position: relative;
    z-index: 1;
  }

  .all-opportunity-image::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 2;
    pointer-events: none;
    background: linear-gradient(180deg, rgba(8,35,19,.04), rgba(8,35,19,.20));
  }

  .all-opportunity-status,
  .all-opportunity-image-label {
    z-index: 3;
  }

  .side-photo,
  .decision-photo,
  .article-cover {
    background-size: cover !important;
    background-position: center !important;
    background-repeat: no-repeat !important;
  }

  .side-photo img,
  .decision-photo img,
  .article-cover img {
    position: relative;
    z-index: 1;
  }

  .market-row .crop-photo {
    background-image: linear-gradient(#eaf1e4, #dbe9d5);
  }

  .market-list {
    gap: 6px !important;
  }

  .market-row {
    min-height: 55px !important;
    padding: 7px 9px !important;
    border-top: 0 !important;
    border: 1px solid #edf1ea !important;
    border-radius: 12px !important;
    background: #fbfcfa !important;
    transition: transform .18s ease, background .18s ease, border-color .18s ease, box-shadow .18s ease;
  }

  .market-row:hover {
    transform: translateX(2px);
    border-color: #d8e4d3 !important;
    background: #f5f9f2 !important;
    box-shadow: 0 6px 16px rgba(25,51,29,.06);
  }

  .crop-photo {
    width: 34px !important;
    height: 34px !important;
    flex: 0 0 34px;
    border-radius: 9px !important;
    object-fit: cover !important;
    background-position: center !important;
  }

  .article-back-button {
    min-height: 40px !important;
    display: inline-flex !important;
    align-items: center;
    gap: 8px;
    padding: 0 14px !important;
    border: 1px solid #dce5d8 !important;
    border-radius: 12px !important;
    background: rgba(255,255,255,.94) !important;
    color: #245f39 !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    box-shadow: 0 7px 20px rgba(23,58,38,.06);
    transition: transform .18s ease, border-color .18s ease, box-shadow .18s ease, background .18s ease;
  }

  .article-back-button:hover {
    transform: translateX(-2px);
    border-color: #b9ceb3 !important;
    background: #f7faf5 !important;
    box-shadow: 0 10px 24px rgba(23,58,38,.10);
  }

  .all-opportunities-modal {
    isolation: isolate;
  }

  @media (max-width: 700px) {
    .all-opportunities-backdrop {
      padding: 10px !important;
    }

    .all-opportunities-modal {
      max-height: calc(100vh - 20px);
      border-radius: 22px !important;
    }

    .all-opportunities-hero,
    .all-opportunities-hero-image {
      min-height: 285px;
      height: 285px;
    }

    .all-opportunities-hero-content {
      padding: 25px 22px;
    }

    .all-opportunities-hero-content h2 {
      font-size: 31px;
    }

    .all-opportunities-toolbar {
      align-items: stretch;
      flex-direction: column;
      padding: 17px 18px 14px;
    }

    .all-opportunities-toolbar-search {
      width: 100%;
    }

    .all-opportunities-list {
      grid-template-columns: 1fr;
      padding: 17px 18px 22px !important;
      max-height: calc(100vh - 390px);
    }

    .all-opportunity-image {
      height: 190px;
    }

    .all-opportunities-hero-stats {
      gap: 7px;
    }
  }
`;

function App() {
  const [opportunities, setOpportunities] = useState(
    FALLBACK_OPPORTUNITIES
  );
  const [selectedProvince, setSelectedProvince] =
    useState("Nampula");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    {
      role: "assistant",
      content:
        "Olá! Sou o Cereal AI. Posso ajudar-te a analisar oportunidades de cereais, produção, preços e potencial por província.",
    },
  ]);
  const [selectedOpportunity, setSelectedOpportunity] =
    useState(null);
  const [currentArticleSlug, setCurrentArticleSlug] = useState(null);
  const [search, setSearch] = useState("");
  const [allOpportunitiesOpen, setAllOpportunitiesOpen] = useState(false);

  const chatInputRef = useRef(null);
  const provinceDropdownRef = useRef(null);
  const [provinceDropdownOpen, setProvinceDropdownOpen] = useState(false);

  function getArticleSlugFromHash() {
    const hash = window.location.hash || "";
    return hash.startsWith("#artigo/")
      ? decodeURIComponent(hash.replace("#artigo/", ""))
      : null;
  }

  function navigateToArticle(article) {
    const slug = article.id;
    window.history.pushState({ article: slug }, "", `#artigo/${encodeURIComponent(slug)}`);
    setCurrentArticleSlug(slug);
    setMobileMenu(false);
    setSelectedOpportunity(null);
    setChatOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function navigateHome(hash = "#top") {
    window.history.pushState({}, "", hash);
    setCurrentArticleSlug(null);
    setMobileMenu(false);
    setTimeout(() => {
      const target = document.querySelector(hash);
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
  }

  useEffect(() => {
    const syncRoute = () => {
      const slug = getArticleSlugFromHash();
      setCurrentArticleSlug(slug);
      if (slug) window.scrollTo({ top: 0 });
    };

    syncRoute();
    window.addEventListener("popstate", syncRoute);
    window.addEventListener("hashchange", syncRoute);

    return () => {
      window.removeEventListener("popstate", syncRoute);
      window.removeEventListener("hashchange", syncRoute);
    };
  }, []);

  useEffect(() => {
    const article = NEWS.find((item) => item.id === currentArticleSlug);
    document.title = article
      ? `${article.title} | Agro Bussiness`
      : "Agro Bussiness | Inteligência que gera valor";
  }, [currentArticleSlug]);

  useEffect(() => {
    loadOpportunities();
  }, []);

  useEffect(() => {
    function handleProvinceOutsideClick(event) {
      if (
        provinceDropdownRef.current &&
        !provinceDropdownRef.current.contains(event.target)
      ) {
        setProvinceDropdownOpen(false);
      }
    }

    function handleProvinceEscape(event) {
      if (event.key === "Escape") {
        setProvinceDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleProvinceOutsideClick);
    document.addEventListener("keydown", handleProvinceEscape);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleProvinceOutsideClick
      );
      document.removeEventListener("keydown", handleProvinceEscape);
    };
  }, []);

  async function loadOpportunities() {
    try {
      const response = await fetch(
        `${API_BASE}/api/opportunities`
      );

      if (!response.ok) {
        throw new Error("Falha ao carregar oportunidades.");
      }

      const data = await response.json();

      const received = Array.isArray(data)
        ? data
        : Array.isArray(data?.opportunities)
          ? data.opportunities
          : [];

      if (received.length > 0) {
        setOpportunities(
          received.map((item) => ({
            ...item,
            image: getCropImage(item.crop),
          }))
        );
      }
    } catch {
      // Mantemos os dados de demonstração enquanto o backend
      // não estiver disponível.
    }
  }

  function openChat(prefill = "") {
    setChatOpen(true);

    if (prefill) {
      setChatMessage(prefill);
    }

    setTimeout(() => {
      chatInputRef.current?.focus();
    }, 150);
  }

  async function sendChatMessage(customMessage = null) {
    const message = (
      customMessage ?? chatMessage
    ).trim();

    if (!message || chatLoading) return;

    setChatMessages((current) => [
      ...current,
      {
        role: "user",
        content: message,
      },
    ]);

    setChatMessage("");
    setChatLoading(true);

    try {
      const response = await fetch(
        `${API_BASE}/api/chat`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message,
            province: selectedProvince,
            opportunity_id: selectedOpportunity?.id ?? null,
            opportunities,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.detail ||
            "Não foi possível contactar o Cereal AI."
        );
      }

      setChatMessages((current) => [
        ...current,
        {
          role: "assistant",
          content:
            data.answer ||
            "Não consegui produzir uma resposta agora.",
        },
      ]);
    } catch (error) {
      setChatMessages((current) => [
        ...current,
        {
          role: "assistant",
          content:
            "Neste momento não consegui contactar o servidor de IA. Confirme se o FastAPI está ligado na porta 8000 e se a OPENAI_API_KEY está configurada.",
          error: true,
        },
      ]);
    } finally {
      setChatLoading(false);
    }
  }

  const filteredOpportunities = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) return opportunities;

    return opportunities.filter((item) =>
      `${item.crop} ${item.province} ${item.status}`
        .toLowerCase()
        .includes(term)
    );
  }, [opportunities, search]);

  const selectedProvinceData =
    PROVINCES.find(
      (province) => province.name === selectedProvince
    ) || PROVINCES[2];

  const provinceOpportunities =
    opportunities.filter(
      (item) =>
        item.province?.toLowerCase() ===
        selectedProvince.toLowerCase()
    );

  const selectedProvinceOpportunityCount =
    provinceOpportunities.length || selectedProvinceData.opportunities;

  const currentArticle = NEWS.find(
    (item) => item.id === currentArticleSlug
  );

  if (currentArticle) {
    return (
      <ArticlePage
        article={currentArticle}
        onBack={() => navigateHome("#resources")}
        onAskAI={() => {
          const prompt = `Analisa o artigo "${currentArticle.title}" e explica as principais implicações para o agro em Moçambique.`;
          navigateHome("#resources");
          setTimeout(() => openChat(prompt), 80);
        }}
      />
    );
  }

  return (
    <div className="app">
      <style>{FINAL_UI_STYLES}</style>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand" onClick={(event) => { event.preventDefault(); navigateHome("#top"); }}>
            <div className="brand-symbol">
              <Leaf size={28} />
              <span />
              <span />
            </div>

            <div>
              <strong>Agro</strong>
              <b>Bussiness</b>
              <small>
                Inteligência que gera valor
              </small>
            </div>
          </a>

          <nav
            className={`main-navigation ${
              mobileMenu ? "open" : ""
            }`}
          >
            <a
              className="active"
              href="#top"
              onClick={(event) => { event.preventDefault(); navigateHome("#top"); }}
            >
              Início
            </a>
            <a
              href="#opportunities"
              onClick={(event) => { event.preventDefault(); navigateHome("#opportunities"); }}
            >
              Oportunidades
            </a>
            <a
              href="#markets"
              onClick={(event) => { event.preventDefault(); navigateHome("#markets"); }}
            >
              Mercados
            </a>
            <a
              href="#production"
              onClick={(event) => { event.preventDefault(); navigateHome("#production"); }}
            >
              Produção
            </a>
            <a
              href="#markets"
              onClick={(event) => { event.preventDefault(); navigateHome("#markets"); }}
            >
              Análises
            </a>
            <a
              href="#resources"
              onClick={(event) => { event.preventDefault(); navigateHome("#resources"); }}
            >
              Recursos
            </a>
            <a
              href="#about"
              onClick={(event) => { event.preventDefault(); navigateHome("#about"); }}
            >
              Sobre Nós
            </a>
          </nav>

          <div className="header-actions">
            <div className="header-search">
              <Search size={16} />
              <input
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Pesquisar..."
                aria-label="Pesquisar oportunidades"
              />
            </div>

            <button
              className="ai-header-button"
              onClick={() => openChat()}
            >
              <Bot size={17} />
              Cereal AI
              <span>✦</span>
            </button>

            <button
              className="profile-button"
              aria-label="Perfil e contacto"
              title="Perfil e contacto"
              onClick={() =>
                openChat(
                  "Como posso acompanhar oportunidades e entrar em contacto com a Agro Bussiness?"
                )
              }
            >
              <Users size={18} />
            </button>

            <button
              className="mobile-toggle"
              onClick={() =>
                setMobileMenu(!mobileMenu)
              }
              aria-label="Menu"
            >
              {mobileMenu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div
  className="hero-photo"
  style={{
    backgroundImage: 'url("https://zas.co.zw/img/features/crop-rows.jpg")'
  }}
/>
          <div className="hero-wash" />

          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow">
                <Leaf size={14} />
                PLATAFORMA DE INTELIGÊNCIA AGRÍCOLA
              </div>

              <h1>
                Dados, Tecnologia
                <br />
                e <em>IA</em> para transformar
                <br />
                o agro em Moçambique
              </h1>

              <p>
                Monitoramos mercados, produção e
                oportunidades de cereais em todo o país
                para ajudar agricultores, cooperativas e
                investidores a tomar decisões melhores.
              </p>

              <div className="hero-actions">
                <a
                  href="#opportunities"
                  className="button button-primary"
                >
                  Explorar oportunidades
                  <ArrowRight size={18} />
                </a>

                <button
                  className="button button-light"
                  onClick={() =>
                    openChat(
                      "Quais são as melhores oportunidades de investimento em Moçambique?"
                    )
                  }
                >
                  <Bot size={18} />
                  Perguntar ao Cereal AI
                </button>
              </div>

              <div className="hero-trust">
                <span>
                  <CheckCircle2 size={15} />
                  Dados organizados
                </span>
                <span>
                  <CheckCircle2 size={15} />
                  Cobertura nacional
                </span>
                <span>
                  <CheckCircle2 size={15} />
                  Apoio por IA
                </span>
              </div>
            </div>

            <div className="hero-map-card">
              <div className="map-card-header">
                <div>
                  <span className="map-card-icon">
                    <Map size={18} />
                  </span>
                  <div>
                    <strong>Mapa de Oportunidades</strong>
                    <small>
                      Potencial agrícola por província
                    </small>
                  </div>
                </div>

                <span className="live-indicator">
                  <i />
                  ACTIVO
                </span>
              </div>

              <div className="map-content">
                <div className="map-legend">
                  <strong>Potencial</strong>

                  <span>
                    <i className="very-high" />
                    Muito alto
                  </span>

                  <span>
                    <i className="high" />
                    Alto
                  </span>

                  <span>
                    <i className="medium" />
                    Médio
                  </span>

                  <span>
                    <i className="low" />
                    Baixo
                  </span>
                </div>

                <div className="mozambique-map">
                  <svg
                    viewBox="0 0 360 600"
                    className="map-silhouette"
                    aria-label="Mapa visual de Moçambique"
                  >
                    <defs>
                      <linearGradient
                        id="mozGreen"
                        x1="0"
                        y1="0"
                        x2="1"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#1f603b"
                        />
                        <stop
                          offset="100%"
                          stopColor="#0e3922"
                        />
                      </linearGradient>
                    </defs>

                    <path
                      d="M130 25
                      L190 45
                      L224 35
                      L257 67
                      L250 115
                      L281 152
                      L263 196
                      L279 244
                      L264 286
                      L279 333
                      L264 379
                      L282 426
                      L260 472
                      L274 510
                      L249 544
                      L228 577
                      L203 565
                      L190 528
                      L174 500
                      L168 458
                      L145 430
                      L130 392
                      L115 356
                      L98 321
                      L91 281
                      L99 241
                      L86 204
                      L101 165
                      L92 128
                      L110 94
                      Z"
                      fill="url(#mozGreen)"
                      stroke="#d6e6cf"
                      strokeWidth="3"
                    />

                    <path
                      d="M110 165
                      L250 115
                      M99 241
                      L263 196
                      M91 281
                      L264 286
                      M115 356
                      L264 379
                      M145 430
                      L260 472"
                      fill="none"
                      stroke="rgba(205,232,199,.2)"
                      strokeWidth="2"
                    />
                  </svg>

                  {PROVINCES.map((province) => (
                    <button
                      key={province.name}
                      className={`province-marker ${
                        selectedProvince ===
                        province.name
                          ? "selected"
                          : ""
                      }`}
                      style={{
                        left: `${province.x}%`,
                        top: `${province.y}%`,
                      }}
                      onClick={() =>
                        setSelectedProvince(
                          province.name
                        )
                      }
                      title={province.name}
                    >
                      <span />
                    </button>
                  ))}
                </div>

                <div className="map-detail-card">
                  <div>
                    <span className="province-status-dot" />
                    <strong>
                      {selectedProvince}
                    </strong>
                  </div>

                  <span className="potential-badge">
                    {selectedProvinceData.potential}
                  </span>

                  <p>
                    {selectedProvinceData.opportunities}{" "}
                    oportunidades activas
                  </p>

                  <div className="mini-crop-row">
                    <span>
                      <Wheat size={13} />
                      {selectedProvinceData.crop}
                    </span>

                    <span>
                      <Sprout size={13} />
                      Potencial agrícola
                    </span>
                  </div>

                  <button
                    onClick={() =>
                      openChat(
                        `Mostra-me os principais dados e oportunidades de ${selectedProvince}.`
                      )
                    }
                  >
                    Ver detalhes da província
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="container hero-kpis">
            <Kpi
              icon={<Sprout />}
              value="128"
              label="Oportunidades activas"
              detail="+12 esta semana"
            />

            <Kpi
              icon={<BarChart3 />}
              value="1.42M t"
              label="Volume potencial"
              detail="+18% vs mês anterior"
            />

            <Kpi
              icon={<MapPin />}
              value="11/11"
              label="Províncias cobertas"
              detail="Todo o país"
            />

            <Kpi
              icon={<Wheat />}
              value="05"
              label="Cereais monitorados"
              detail="Milho, Arroz, Soja..."
            />

            <Kpi
              icon={<CloudSun />}
              value="Diária"
              label="Actualização"
              detail="Fontes oficiais e locais"
            />

            <Kpi
              icon={<ShieldCheck />}
              value="99%"
              label="Confiabilidade"
              detail="Dados verificados"
            />
          </div>
        </section>

        <section
          className="dashboard-section"
          id="opportunities"
        >
          <div className="container">
            <SectionTitle
              eyebrow="EXPLORAR"
              title="Oportunidades para acompanhar"
              text="Veja onde existem sinais interessantes de produção, mercado e investimento."
              action="Ver todas"
              href="#opportunities"
              onAction={() => setAllOpportunitiesOpen(true)}
            />

            <div className="dashboard-grid">
              <div className="dashboard-card market-card">
                <CardHeading
                  icon={<LineChart />}
                  title="Mercados em destaque"
                  action="Ver todos"
                  href="#markets"
                />

                <div className="market-list">
                  {[
                    [
                      "Milho",
                      "18.500 MT/t",
                      "+12,4%",
                    ],
                    [
                      "Arroz",
                      "31.200 MT/t",
                      "+8,7%",
                    ],
                    [
                      "Soja",
                      "28.700 MT/t",
                      "+5,3%",
                    ],
                    [
                      "Sorgo",
                      "16.900 MT/t",
                      "+10,1%",
                    ],
                    [
                      "Trigo",
                      "22.400 MT/t",
                      "+15,6%",
                    ],
                  ].map(
                    ([crop, price, trend]) => (
                      <button
                        type="button"
                        className="market-row"
                        key={crop}
                        onClick={() =>
                          openChat(`Analisa o mercado de ${crop}: preço ${price}, tendência ${trend}. O que devo considerar?`)
                        }
                        title={`Analisar ${crop} com Cereal AI`}
                      >
                        <div className="market-crop">
                          <img
                            className="crop-photo"
                            src={getCropImage(crop)}
                            data-crop={crop}
                            style={{ backgroundImage: `url("${getCropImage(crop)}"), url("${getCropFallback(crop)}")` }}
                            alt=""
                            aria-hidden="true"
                            onError={handleImageError}
                          />
                          <strong>{crop}</strong>
                        </div>

                        <span>{price}</span>

                        <b>{trend}</b>

                        <TrendingUp size={17} />
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="dashboard-card recent-card">
                <CardHeading
                  icon={<Sprout />}
                  title="Oportunidades recentes"
                  action="Ver todas"
                  onAction={() => setAllOpportunitiesOpen(true)}
                />

                <div className="recent-list">
                  {filteredOpportunities
                    .slice(0, 4)
                    .map((item) => (
                      <button
                        className="recent-opportunity"
                        key={item.id}
                        onClick={() =>
                          setSelectedOpportunity(
                            item
                          )
                        }
                      >
                        <img
                          src={getCropImage(item.crop)}
                          data-crop={item.crop}
                          alt={item.crop}
                          onError={handleImageError}
                        />

                        <div>
                          <strong>
                            Produção de{" "}
                            {item.crop}
                          </strong>

                          <span>
                            {item.province} ·{" "}
                            {item.production}
                          </span>
                        </div>

                        <small
                          className={
                            item.statusType
                          }
                        >
                          {item.status}
                        </small>
                      </button>
                    ))}
                </div>

                <button
                  type="button"
                  className="full-card-button"
                  onClick={() => setAllOpportunitiesOpen(true)}
                >
                  Ver todas as oportunidades
                  <ArrowRight size={15} />
                </button>
              </div>

              <div className="dashboard-card ai-preview">
                <CardHeading
                  icon={<Bot />}
                  title="Cereal AI"
                  action="Abrir"
                  onAction={() => openChat()}
                />

                <span className="ai-online">
                  <i />
                  Online
                </span>

                <div className="ai-preview-message">
                  Olá! 👋
                  <br />
                  Sou o Cereal AI, o teu assistente
                  especializado em agricultura,
                  mercados e oportunidades.
                </div>

                <button
                  onClick={() =>
                    openChat(
                      "Quais são as melhores oportunidades na minha província?"
                    )
                  }
                  className="ai-suggestion"
                >
                  <span>✦</span>
                  Melhores oportunidades na minha província
                </button>

                <button
                  onClick={() =>
                    openChat(
                      "Compare milho e arroz para investimento."
                    )
                  }
                  className="ai-suggestion"
                >
                  <span>✦</span>
                  Compare milho e arroz
                </button>

                <button
                  onClick={() =>
                    openChat(
                      "Quais províncias apresentam maior potencial?"
                    )
                  }
                  className="ai-suggestion"
                >
                  <span>✦</span>
                  Províncias com maior potencial
                </button>

                <button
                  className="ai-open-button"
                  onClick={() => openChat()}
                >
                  Conversar com Cereal AI
                  <ArrowUpRight size={15} />
                </button>
              </div>

              <div className="dashboard-card insights-card">
                <CardHeading
                  icon={<TrendingUp />}
                  title="Insights inteligentes"
                  action="Ver todos"
                  onAction={() =>
                    openChat("Apresenta os principais insights disponíveis na plataforma e explica o que significam para o agro.")
                  }
                />

                <Insight
                  icon={<BarChart3 />}
                  title="Demanda por milho"
                  text="Aumentou 24% nas últimas 4 semanas"
                />

                <Insight
                  icon={<Wheat />}
                  title="Preço do arroz"
                  text="Estável com tendência de alta"
                />

                <Insight
                  icon={<Globe2 />}
                  title="Exportações"
                  text="+18% comparado ao mês anterior"
                />

                <Insight
                  icon={<Sprout />}
                  title="Produção nacional"
                  text="Estimativa de crescimento de 9%"
                />

                <Insight
                  icon={<CloudSun />}
                  title="Clima favorável"
                  text="Condições positivas para plantio"
                />
              </div>

              <div className="dashboard-card technology-card">
                <CardHeading
                  icon={<Leaf />}
                  title="Tecnologias que usamos"
                />

                <TechItem
                  name="React + Vite"
                  text="Interface rápida e moderna"
                  mark="R"
                />

                <TechItem
                  name="FastAPI"
                  text="Backend robusto e escalável"
                  mark="F"
                />

                <TechItem
                  name="Python"
                  text="Inteligência e processamento"
                  mark="Py"
                />

                <TechItem
                  name="OpenAI API"
                  text="Cereal AI inteligente"
                  mark="AI"
                />

                <TechItem
                  name="JSON / APIs"
                  text="Dados agrícolas estruturados"
                  mark="API"
                />
              </div>
            </div>
          </div>
        </section>

        <section
          className="province-section"
          id="production"
        >
          <div className="container">
            <div className="province-layout-new">
              <div className="province-copy">
                <span className="section-label">
                  COBERTURA NACIONAL
                </span>

                <h2>
                  Explore o agro
                  <br />
                  de <em>província</em> em província.
                </h2>

                <p>
                  Descubra onde estão as oportunidades,
                  quais culturas estão a crescer e onde
                  existe maior potencial para investimento.
                </p>

                <div
                  className={`province-selector ${provinceDropdownOpen ? "is-open" : ""}`}
                  ref={provinceDropdownRef}
                  style={{
                    position: "relative",
                    zIndex: provinceDropdownOpen ? 30 : 5,
                  }}
                >
                  <button
                    type="button"
                    className="province-selector-trigger"
                    aria-haspopup="listbox"
                    aria-expanded={provinceDropdownOpen}
                    onClick={() =>
                      setProvinceDropdownOpen((open) => !open)
                    }
                  >
                    <span className="province-selector-leading">
                      <MapPin size={17} />
                    </span>

                    <span className="province-selector-value">
                      <small>Província</small>
                      <strong>{selectedProvince}</strong>
                    </span>

                    <ChevronDown
                      size={18}
                      className="province-selector-chevron"
                    />
                  </button>

                  {provinceDropdownOpen && (
                    <div
                      className="province-dropdown-menu"
                      role="listbox"
                      aria-label="Seleccionar província"
                    >
                      <div className="province-dropdown-label">
                        Seleccione uma província
                      </div>

                      {PROVINCES.map((province) => (
                        <button
                          type="button"
                          role="option"
                          aria-selected={
                            selectedProvince === province.name
                          }
                          className={`province-dropdown-option ${
                            selectedProvince === province.name
                              ? "selected"
                              : ""
                          }`}
                          key={province.name}
                          onClick={() => {
                            setSelectedProvince(province.name);
                            setProvinceDropdownOpen(false);
                          }}
                        >
                          <span className="province-option-icon">
                            <MapPin size={14} />
                          </span>

                          <span>
                            <strong>{province.name}</strong>
                            <small>
                              {province.opportunities} oportunidades ·{" "}
                              {province.potential}
                            </small>
                          </span>

                          {selectedProvince === province.name && (
                            <CheckCircle2 size={17} />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="province-stat-box">
                  <div>
                    <span>Oportunidades</span>
                    <strong>
                      {
                        selectedProvinceData.opportunities
                      }
                    </strong>
                  </div>

                  <div>
                    <span>Potencial</span>
                    <strong>
                      {
                        selectedProvinceData.potential
                      }
                    </strong>
                  </div>

                  <div>
                    <span>Cultura</span>
                    <strong>
                      {selectedProvinceData.crop}
                    </strong>
                  </div>
                </div>
              </div>

              <div className="large-map">
                <div className="large-map-header">
                  <div>
                    <Map size={18} />
                    <strong>
                      Mapa de oportunidades
                    </strong>
                  </div>

                  <span>
                    Clique numa província
                  </span>
                </div>

                <div className="large-map-canvas">
                  <svg
                    viewBox="0 0 480 680"
                    className="large-map-shape"
                  >
                    <defs>
                      <linearGradient
                        id="largeMapGradient"
                        x1="0"
                        y1="0"
                        x2="1"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#2a7044"
                        />
                        <stop
                          offset="100%"
                          stopColor="#103b24"
                        />
                      </linearGradient>
                    </defs>

                    <path
                      d="M177 20
                      L251 48
                      L292 37
                      L341 75
                      L333 127
                      L376 174
                      L353 224
                      L371 279
                      L351 326
                      L372 382
                      L349 434
                      L373 488
                      L348 542
                      L362 582
                      L327 627
                      L301 661
                      L272 644
                      L256 602
                      L236 566
                      L230 518
                      L200 482
                      L178 437
                      L156 394
                      L143 347
                      L151 301
                      L132 257
                      L151 211
                      L139 167
                      L159 119
                      L148 79
                      Z"
                      fill="url(#largeMapGradient)"
                      stroke="#dbead8"
                      strokeWidth="4"
                    />

                    <path
                      d="M155 211 L333 127
                      M151 301 L353 224
                      M143 347 L351 326
                      M156 394 L349 434
                      M178 437 L348 542
                      M200 482 L327 627"
                      stroke="rgba(220,240,216,.2)"
                      strokeWidth="2"
                      fill="none"
                    />
                  </svg>

                  {PROVINCES.map(
                    (province) => (
                      <button
                        key={province.name}
                        className={`large-map-marker ${
                          selectedProvince ===
                          province.name
                            ? "active"
                            : ""
                        }`}
                        style={{
                          left: `${province.x}%`,
                          top: `${province.y}%`,
                        }}
                        onClick={() =>
                          setSelectedProvince(
                            province.name
                          )
                        }
                      >
                        <span />
                        <b>{province.name}</b>
                      </button>
                    )
                  )}

                  <div className="map-floating-info">
                    <span>SELECCIONADA</span>
                    <strong>
                      {selectedProvince}
                    </strong>
                    <small>
                      {selectedProvinceOpportunityCount}{" "}
                      oportunidades
                    </small>
                  </div>
                </div>

                <div className="large-map-footer">
                  <span>
                    <i className="very-high" />
                    Muito alto
                  </span>
                  <span>
                    <i className="high" />
                    Alto
                  </span>
                  <span>
                    <i className="medium" />
                    Médio
                  </span>

                  <strong>
                    Dados demonstrativos da plataforma
                  </strong>
                </div>
              </div>

              <div className="province-side-card">
                <span className="section-label">
                  PROVÍNCIA SELECCIONADA
                </span>

                <h3>{selectedProvince}</h3>

                <p>
                  Existe potencial para explorar
                  oportunidades ligadas a{" "}
                  <strong>
                    {selectedProvinceData.crop}
                  </strong>
                  .
                </p>

                <div className="side-opportunity">
                  <Sprout size={18} />
                  <div>
                    <strong>
                      {selectedProvinceOpportunityCount}{" "}
                      oportunidades
                    </strong>
                    <span>
                      disponíveis para análise
                    </span>
                  </div>
                </div>

                <div className="side-photo" style={{ backgroundImage: `url("${AGRO_LANDSCAPE_IMAGE}"), url("${IMAGE_FALLBACK}")` }}>
                  <img
                    src={AGRO_LANDSCAPE_IMAGE}
                    alt="Agricultura em Moçambique"
                    onError={handleImageError}
                  />
                </div>

                <button
                  onClick={() =>
                    openChat(
                      `Analisa as oportunidades agrícolas de ${selectedProvince}.`
                    )
                  }
                  className="dark-button"
                >
                  Perguntar ao Cereal AI
                  <Bot size={16} />
                </button>
              </div>
            </div>
          </div>
        </section>

        <section
          className="decision-section"
          id="markets"
        >
          <div className="container decision-grid">
            <div className="decision-photo" style={{ backgroundImage: `url("${AGRO_LANDSCAPE_IMAGE}"), url("${IMAGE_FALLBACK}")` }}>
              <img
                src={AGRO_LANDSCAPE_IMAGE}
                alt="Agricultor numa plantação"
                onError={handleImageError}
              />

              <div className="photo-caption">
                <Tractor size={17} />
                Tecnologia para quem produz.
              </div>
            </div>

            <div className="decision-copy">
              <span className="section-label">
                AGRO INTELLIGENCE
              </span>

              <h2>
                Decisões melhores.
                <br />
                <em>Colheitas maiores.</em>
              </h2>

              <p>
                A Agro Bussiness junta informação agrícola,
                análise de mercado e inteligência artificial
                numa única experiência para ajudar-te a
                decidir onde, quando e como investir.
              </p>

              <div className="decision-features">
                <Feature
                  icon={<BarChart3 />}
                  title="Mercados"
                  text="Acompanhe preços e tendências."
                />

                <Feature
                  icon={<Sprout />}
                  title="Produção"
                  text="Veja oportunidades por cultura."
                />

                <Feature
                  icon={<MapPin />}
                  title="Províncias"
                  text="Compare potencial regional."
                />

                <Feature
                  icon={<Bot />}
                  title="Cereal AI"
                  text="Tire dúvidas em tempo real."
                />
              </div>

              <button
                className="button button-primary"
                onClick={() => openChat()}
              >
                Começar análise
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </section>

        <section
          className="section news-section"
          id="resources"
        >
          <div className="container">
            <SectionTitle
              eyebrow="INFORMAÇÃO"
              title="Notícias & Recursos"
              text="Conteúdo para compreender melhor o mercado agrícola e tomar decisões informadas."
              action="Ver todos"
              href="#resources"
            />

            <div className="news-grid">
              {NEWS.map((item) => (
                <article
                  className="news-card"
                  key={item.title}
                >
                  <div className="news-photo">
                    <img
                      src={item.image}
                      alt={item.title}
                      onError={handleImageError}
                    />
                    <span>{item.category}</span>
                  </div>

                  <div className="news-content">
                    <small>{item.date}</small>
                    <h3>{item.title}</h3>

                    <button
                      type="button"
                      onClick={() => navigateToArticle(item)}
                    >
                      Ler artigo
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="trust-section">
          <div className="container trust-grid">
            <Trust
              icon={<ShieldCheck />}
              title="Dados confiáveis"
              text="Fontes oficiais e verificadas"
            />

            <Trust
              icon={<Bot />}
              title="IA avançada"
              text="Análise inteligente e contextual"
            />

            <Trust
              icon={<MapPin />}
              title="Cobertura nacional"
              text="Todo o território moçambicano"
            />

            <Trust
              icon={<CloudSun />}
              title="Actualização"
              text="Informação sempre em evolução"
            />

            <Trust
              icon={<Users />}
              title="Feito para pessoas"
              text="Agricultores, negócios e investidores"
            />
          </div>
        </section>
      </main>

      <footer
        className="site-footer"
        id="about"
      >
        <div className="container footer-grid">
          <div className="footer-brand">
            <a href="#top" className="brand" onClick={(event) => { event.preventDefault(); navigateHome("#top"); }}>
              <div className="brand-symbol">
                <Leaf size={28} />
                <span />
                <span />
              </div>

              <div>
                <strong>Agro</strong>
                <b>Bussiness</b>
                <small>
                  Inteligência que gera valor
                </small>
              </div>
            </a>

            <p>
              Conectamos dados, tecnologia, pessoas e
              oportunidades para impulsionar o agro
              moçambicano.
            </p>

            <div className="footer-social">
              <button type="button" aria-label="Facebook" onClick={() => openChat("Quero conhecer os canais oficiais da Agro Bussiness.")}>f</button>
              <button type="button" aria-label="X" onClick={() => openChat("Quero conhecer os canais oficiais da Agro Bussiness.")}>X</button>
              <button type="button" aria-label="LinkedIn" onClick={() => openChat("Quero conhecer os canais oficiais da Agro Bussiness.")}>in</button>
              <button type="button" aria-label="YouTube" onClick={() => openChat("Quero conhecer os canais oficiais da Agro Bussiness.")}>▶</button>
            </div>
          </div>

          <FooterColumn
            title="Plataforma"
            links={[
              ["Oportunidades", "#opportunities"],
              ["Mercados", "#markets"],
              ["Produção", "#production"],
              ["Análises", "#markets"],
              ["Cereal AI", "#top"],
            ]}
          />

          <FooterColumn
            title="Empresa"
            links={[
              ["Sobre nós", "#about"],
              ["Como funciona", "#top"],
              ["Parcerias", "#about"],
              ["Contacto", "#about"],
            ]}
          />

          <FooterColumn
            title="Recursos"
            links={[
              ["Notícias", "#resources"],
              ["Dados agrícolas", "#production"],
              ["Perguntas frequentes", "#about"],
              ["Termos de uso", "#about"],
            ]}
          />

          <div className="footer-contact">
            <span className="section-label">
              CONTACTO
            </span>

            <h3>
              Vamos transformar
              <br />
              oportunidades em
              <br />
              crescimento.
            </h3>

            <p>
              contacto@agrobussiness.co.mz
            </p>

            <p>Maputo, Moçambique</p>
          </div>
        </div>

                <div className="container footer-bottom">
          <div className="footer-bottom-signature">

            <span className="footer-bottom-line"></span>

            <p>
              DESENVOLVIDO COM MUITA HUMILDADE E APREÇO ÀS
              TECNOLOGIAS EMERGENTES, POR MIGUEL JACINTO
              NCUNA <span>🫆</span>
            </p>

            <small>
              Agro Bussiness · Inteligência para o agro
            </small>

            <span className="footer-bottom-line"></span>

          </div>
        </div>      </footer>

      {selectedOpportunity && (
        <div
          className="modal-backdrop"
          onClick={() =>
            setSelectedOpportunity(null)
          }
        >
          <div
            className="opportunity-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <button
              className="modal-close"
              onClick={() =>
                setSelectedOpportunity(null)
              }
            >
              <X size={19} />
            </button>

            <img
              src={getCropImage(selectedOpportunity.crop)}
              alt={selectedOpportunity.crop}
              data-crop={selectedOpportunity.crop}
              onError={handleImageError}
            />

            <div>
              <span className="section-label">
                OPORTUNIDADE
              </span>

              <h2>
                {selectedOpportunity.crop}
              </h2>

              <p>
                {selectedOpportunity.province} ·{" "}
                {selectedOpportunity.status}
              </p>

              <div className="modal-data">
                <div>
                  <span>Produção</span>
                  <strong>
                    {selectedOpportunity.production}
                  </strong>
                </div>

                <div>
                  <span>Preço</span>
                  <strong>
                    {selectedOpportunity.price}
                  </strong>
                </div>

                <div>
                  <span>Tendência</span>
                  <strong>
                    {selectedOpportunity.trend}
                  </strong>
                </div>
              </div>

              <button
                className="button button-primary"
                onClick={() => {
                  const crop =
                    selectedOpportunity.crop;

                  setSelectedOpportunity(null);

                  openChat(
                    `Analisa esta oportunidade de ${crop} e diz-me os principais factores que devo considerar antes de investir.`
                  );
                }}
              >
                Analisar com Cereal AI
                <Bot size={17} />
              </button>
            </div>
          </div>
        </div>
      )}

      {allOpportunitiesOpen && (
        <div
          className="modal-backdrop all-opportunities-backdrop"
          onClick={() => setAllOpportunitiesOpen(false)}
        >
          <div
            className="all-opportunities-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="all-opportunities-hero">
              <div className="all-opportunities-hero-image" style={{ backgroundImage: `url("${AGRO_LANDSCAPE_IMAGE}"), url("${IMAGE_FALLBACK}")` }}>
                <img
                  src={AGRO_LANDSCAPE_IMAGE}
                  alt="Paisagem agrícola de Moçambique"
                  onError={handleImageError}
                />
                <div className="all-opportunities-hero-overlay" />
                <div className="all-opportunities-hero-content">
                  <span className="all-opportunities-kicker">
                    <Sprout size={14} />
                    CENTRAL DE OPORTUNIDADES
                  </span>
                  <h2>Todas as oportunidades</h2>
                  <p>
                    Explore culturas, províncias, produção, preços e tendências
                    numa experiência pensada para decisões mais rápidas.
                  </p>
                  <div className="all-opportunities-hero-stats">
                    <span>
                      <strong>{filteredOpportunities.length}</strong>
                      oportunidades
                    </span>
                    <span>
                      <strong>{new Set(filteredOpportunities.map((item) => item.province)).size}</strong>
                      províncias
                    </span>
                    <span>
                      <strong>{new Set(filteredOpportunities.map((item) => item.crop)).size}</strong>
                      culturas
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="modal-close all-opportunities-close"
                onClick={() => setAllOpportunitiesOpen(false)}
                aria-label="Fechar oportunidades"
              >
                <X size={20} />
              </button>
            </div>

            <div className="all-opportunities-toolbar">
              <div>
                <span className="section-label">EXPLORAR</span>
                <strong>Oportunidades disponíveis</strong>
                <small>
                  Seleccione um cartão para abrir os detalhes completos.
                </small>
              </div>

              <div className="all-opportunities-toolbar-search">
                <Search size={16} />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Pesquisar cultura ou província..."
                  aria-label="Pesquisar todas as oportunidades"
                />
              </div>
            </div>

            <div className="all-opportunities-list">
              {filteredOpportunities.length > 0 ? (
                filteredOpportunities.map((item) => (
                  <button
                    type="button"
                    className="all-opportunity-card"
                    key={item.id}
                    onClick={() => {
                      setAllOpportunitiesOpen(false);
                      setSelectedOpportunity(item);
                    }}
                  >
                    <div className="all-opportunity-image" style={{ backgroundImage: `url("${getCropImage(item.crop)}"), url("${getCropFallback(item.crop)}")` }}>
                      <img
                        src={getCropImage(item.crop)}
                        alt={`Produção de ${item.crop}`}
                        data-crop={item.crop}
                        onError={handleImageError}
                      />
                      <span className={`all-opportunity-status ${item.statusType}`}>
                        {item.status}
                      </span>
                      <span className="all-opportunity-image-label">
                        {item.crop}
                      </span>
                    </div>

                    <div className="all-opportunity-card-body">
                      <div className="all-opportunity-card-top">
                        <span>
                          <MapPin size={13} />
                          {item.province}
                        </span>
                        <ArrowUpRight size={16} />
                      </div>

                      <h3>Produção de {item.crop}</h3>

                      <div className="all-opportunity-data">
                        <div>
                          <span>Produção</span>
                          <strong>{item.production}</strong>
                        </div>
                        <div>
                          <span>Preço</span>
                          <strong>{item.price}</strong>
                        </div>
                        <div>
                          <span>Tendência</span>
                          <strong>{item.trend}</strong>
                        </div>
                      </div>

                      <div className="all-opportunity-card-footer">
                        <span>
                          <Wheat size={14} />
                          Cereais monitorados
                        </span>
                        <b>Ver oportunidade</b>
                      </div>
                    </div>
                  </button>
                ))
              ) : (
                <div className="all-opportunities-empty">
                  <Search size={24} />
                  <strong>Nenhuma oportunidade encontrada</strong>
                  <p>Tente pesquisar por outra cultura ou província.</p>
                  <button
                    type="button"
                    className="button button-light"
                    onClick={() => setSearch("")}
                  >
                    Limpar pesquisa
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="floating-ai">
        {chatOpen && (
          <div className="chat-window">
            <div className="chat-top">
              <div className="chat-identity">
                <div className="chat-avatar">
                  <Bot size={19} />
                </div>

                <div>
                  <strong>Cereal AI</strong>
                  <span>
                    <i />
                    Assistente agrícola
                  </span>
                </div>
              </div>

              <button
                onClick={() => setChatOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="chat-messages">
              {chatMessages.map(
                (message, index) => (
                  <div
                    key={index}
                    className={`chat-message ${message.role} ${
                      message.error
                        ? "error"
                        : ""
                    }`}
                  >
                    {message.content}
                  </div>
                )
              )}

              {chatLoading && (
                <div className="chat-message assistant typing">
                  <span />
                  <span />
                  <span />
                </div>
              )}
            </div>

            <div className="chat-quick-actions">
              <button
                onClick={() =>
                  sendChatMessage(
                    "Quais são as melhores oportunidades em Nampula?"
                  )
                }
              >
                Nampula
              </button>

              <button
                onClick={() =>
                  sendChatMessage(
                    "Compare milho e arroz para investimento."
                  )
                }
              >
                Milho vs Arroz
              </button>

              <button
                onClick={() =>
                  sendChatMessage(
                    "Quais províncias apresentam maior potencial?"
                  )
                }
              >
                Províncias
              </button>
            </div>

            <form
              className="chat-form"
              onSubmit={(event) => {
                event.preventDefault();
                sendChatMessage();
              }}
            >
              <input
                ref={chatInputRef}
                value={chatMessage}
                onChange={(event) =>
                  setChatMessage(
                    event.target.value
                  )
                }
                placeholder="Pergunte sobre o agro..."
              />

              <button
                type="submit"
                disabled={
                  chatLoading ||
                  !chatMessage.trim()
                }
              >
                <Send size={17} />
              </button>
            </form>
          </div>
        )}

        {!chatOpen && (
          <button
            className="floating-ai-button"
            onClick={() => openChat()}
            aria-label="Abrir Cereal AI"
          >
            <span />
            <Bot size={26} />
          </button>
        )}
      </div>
    </div>
  );
}

function Kpi({
  icon,
  value,
  label,
  detail,
}) {
  return (
    <div className="kpi">
      <div className="kpi-icon">{icon}</div>

      <div>
        <strong>{value}</strong>
        <span>{label}</span>
        <small>{detail}</small>
      </div>
    </div>
  );
}

function SectionTitle({
  eyebrow,
  title,
  text,
  action,
  href = "#opportunities",
  onAction,
}) {
  return (
    <div className="section-title-row">
      <div>
        <span className="section-label">{eyebrow}</span>
        <h2>{title}</h2>
        {text && <p>{text}</p>}
      </div>

      {action && (
        onAction ? (
          <button type="button" className="section-action-button" onClick={onAction}>
            {action}
            <ArrowRight size={16} />
          </button>
        ) : (
          <a
            href={href}
            onClick={(event) => {
              event.preventDefault();
              const target = document.querySelector(href);
              target?.scrollIntoView({ behavior: "smooth", block: "start" });
              window.history.replaceState({}, "", href);
            }}
          >
          {action}
          <ArrowRight size={16} />
          </a>
        )
      )}
    </div>
  );
}

function CardHeading({
  icon,
  title,
  action,
  onAction,
  href = "#opportunities",
}) {
  return (
    <div className="card-heading">
      <div>
        <span>{icon}</span>
        <h3>{title}</h3>
      </div>

      {action &&
        (onAction ? (
          <button type="button" className="card-heading-action" onClick={onAction}>
            {action}
            <ArrowUpRight size={13} />
          </button>
        ) : (
          <a
            href={href}
            onClick={(event) => {
              event.preventDefault();
              document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
              window.history.replaceState({}, "", href);
            }}
          >
            {action}
            <ArrowUpRight size={13} />
          </a>
        ))}
    </div>
  );
}

function Insight({
  icon,
  title,
  text,
}) {
  return (
    <div className="insight-row">
      <span>{icon}</span>

      <div>
        <strong>{title}</strong>
        <small>{text}</small>
      </div>
    </div>
  );
}

function TechItem({
  name,
  text,
  mark,
}) {
  return (
    <div className="tech-item">
      <span>{mark}</span>

      <div>
        <strong>{name}</strong>
        <small>{text}</small>
      </div>
    </div>
  );
}

function Feature({
  icon,
  title,
  text,
}) {
  return (
    <div className="feature">
      <span>{icon}</span>

      <div>
        <strong>{title}</strong>
        <small>{text}</small>
      </div>
    </div>
  );
}

function Trust({
  icon,
  title,
  text,
}) {
  return (
    <div className="trust">
      <span>{icon}</span>

      <div>
        <strong>{title}</strong>
        <small>{text}</small>
      </div>
    </div>
  );
}

function FooterColumn({
  title,
  links,
}) {
  return (
    <div className="footer-column">
      <h4>{title}</h4>
      {links.map(([label, href]) => (
        <a
          href={href}
          key={label}
          onClick={(event) => {
            if (href.startsWith("#")) {
              event.preventDefault();
              document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
              window.history.replaceState({}, "", href);
            }
          }}
        >
          {label}
        </a>
      ))}
    </div>
  );
}

function ArticlePage({ article, onBack, onAskAI }) {
  return (
    <div className="article-page">
      <header className="site-header article-header">
        <div className="container header-inner">
          <a href="#top" className="brand" onClick={(event) => { event.preventDefault(); onBack(); }}>
            <div className="brand-symbol">
              <Leaf size={28} />
              <span />
              <span />
            </div>
            <div>
              <strong>Agro</strong>
              <b>Bussiness</b>
              <small>Inteligência que gera valor</small>
            </div>
          </a>
          <button type="button" className="article-back-button" onClick={onBack}>
            <ChevronLeft size={17} />
            Voltar aos recursos
          </button>
        </div>
      </header>

      <main>
        <article className="article-reader">
          <div className="container article-reader-inner">
            <div className="article-meta-row">
              <span className="section-label">{article.category}</span>
              <span>{article.date}</span>
            </div>

            <h1>{article.title}</h1>
            <p className="article-lead">{article.excerpt}</p>

            <div className="article-cover" style={{ backgroundImage: `url("${getArticleImage(article)}"), url("${IMAGE_FALLBACK}")` }}>
              <img src={getArticleImage(article)} alt={article.title} onError={handleImageError} />
            </div>

            <div className="article-body-grid">
              <aside className="article-aside">
                <div className="article-aside-card">
                  <span className="section-label">LEITURA</span>
                  <strong>Agro Bussiness</strong>
                  <small>Informação para decisões agrícolas mais conscientes.</small>
                  <button type="button" className="button button-primary" onClick={onAskAI}>
                    Analisar com Cereal AI
                    <Bot size={16} />
                  </button>
                </div>
              </aside>

              <div className="article-content">
                {article.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}

                <div className="article-tags">
                  {article.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>

                <div className="article-end-actions">
                  <button type="button" className="button button-light" onClick={onBack}>
                    <ChevronLeft size={16} />
                    Voltar aos recursos
                  </button>
                  <button type="button" className="button button-primary" onClick={onAskAI}>
                    Perguntar ao Cereal AI
                    <Bot size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </article>
      </main>
    </div>
  );
}

export default App;








