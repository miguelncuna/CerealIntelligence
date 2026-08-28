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
  Quote,
  Search,
  ShieldCheck,
  Sprout,
  Tractor,
  TrendingUp,
  Users,
  X,
  Wheat,
} from "lucide-react";

import { useState } from "react";
import "./App.css";

const provinces = [
  "Todas",
  "Cabo Delgado",
  "Gaza",
  "Inhambane",
  "Manica",
  "Maputo",
  "Nampula",
  "Niassa",
  "Sofala",
  "Tete",
  "Zambézia",
  "Maputo Cidade",
];

const opportunities = [
  {
    id: 1,
    crop: "Milho",
    province: "Nampula",
    icon: "🌽",
    image:
      "https://images.unsplash.com/photo-1601598851547-4302969d52a9?auto=format&fit=crop&w=900&q=85",
    status: "ALTO POTENCIAL",
    statusType: "high",
    production: "5.000 t",
    price: "18.500 MT/t",
    trend: "+12,4%",
  },
  {
    id: 2,
    crop: "Arroz",
    province: "Zambézia",
    icon: "🌾",
    image:
      "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=900&q=85",
    status: "ALTO POTENCIAL",
    statusType: "high",
    production: "4.500 t",
    price: "31.200 MT/t",
    trend: "+8,7%",
  },
  {
    id: 3,
    crop: "Soja",
    province: "Tete",
    icon: "🌱",
    image:
      "https://images.unsplash.com/photo-1598512752271-33f089f8c4ea?auto=format&fit=crop&w=900&q=85",
    status: "MÉDIO POTENCIAL",
    statusType: "medium",
    production: "3.200 t",
    price: "28.700 MT/t",
    trend: "+5,3%",
  },
  {
    id: 4,
    crop: "Sorgo",
    province: "Manica",
    icon: "🌾",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=85",
    status: "ALTO POTENCIAL",
    statusType: "high",
    production: "2.800 t",
    price: "16.900 MT/t",
    trend: "+10,1%",
  },
  {
    id: 5,
    crop: "Trigo",
    province: "Cabo Delgado",
    icon: "🌾",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85",
    status: "EM CRESCIMENTO",
    statusType: "growth",
    production: "1.900 t",
    price: "22.400 MT/t",
    trend: "+15,6%",
  },
];

const news = [
  {
    date: "24 MAI 2026",
    category: "Mercado",
    title: "Mercado de milho apresenta novas oportunidades no norte",
    image:
      "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=700&q=85",
  },
  {
    date: "22 MAI 2026",
    category: "Produção",
    title: "Boas práticas para aumentar a produtividade do arroz",
    image:
      "https://images.unsplash.com/photo-1535090467336-9501f96eef89?auto=format&fit=crop&w=700&q=85",
  },
  {
    date: "20 MAI 2026",
    category: "Mercado",
    title: "Exportações de cereais mostram sinais de crescimento",
    image:
      "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=700&q=85",
  },
  {
    date: "18 MAI 2026",
    category: "Tecnologia",
    title: "Como a inteligência artificial está a transformar o agro",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=700&q=85",
  },
  {
    date: "16 MAI 2026",
    category: "Recursos",
    title: "Financiamento rural: oportunidades para produtores",
    image:
      "https://images.unsplash.com/photo-1495107334309-fcf20504a5ab?auto=format&fit=crop&w=700&q=85",
  },
];

function App() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [selectedProvince, setSelectedProvince] = useState("Nampula");
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <div className="app-shell">
      <header className="navbar">
        <div className="container navbar-inner">
          <a href="#top" className="brand">
            <div className="brand-mark">
              <Leaf size={28} strokeWidth={2.1} />
              <span className="brand-stem brand-stem-one" />
              <span className="brand-stem brand-stem-two" />
            </div>

            <div className="brand-name">
              <strong>Agro</strong>
              <span>Bussiness</span>
            </div>
          </a>

          <nav className={`main-nav ${mobileMenu ? "nav-open" : ""}`}>
            <a className="active" href="#opportunities">
              Oportunidades
            </a>
            <a href="#markets">Mercados</a>
            <a href="#production">Produção</a>
            <a href="#analysis">Análises</a>
            <a href="#resources">Recursos</a>
            <a href="#about">Sobre</a>
          </nav>

          <div className="navbar-actions">
            <button
              className="ai-nav-button"
              onClick={() => setChatOpen(true)}
            >
              <Bot size={17} />
              Cereal AI
              <span>✦</span>
            </button>

            <button className="profile-button" aria-label="Perfil">
              <Users size={18} />
            </button>

            <button
              className="mobile-menu-button"
              onClick={() => setMobileMenu(!mobileMenu)}
            >
              {mobileMenu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="hero-image" />

          <div className="hero-overlay" />

          <div className="container hero-container">
            <div className="hero-copy">
              <div className="hero-badge">
                <span />
                INTELIGÊNCIA QUE GERA VALOR
                <Leaf size={13} />
              </div>

              <h1>
                Conectamos dados,
                <br />
                pessoas e{" "}
                <span className="green-word">oportunidades</span>
                <br />
                para o agro crescer.
              </h1>

              <p>
                Explore mercados, produção e oportunidades de negócio
                de cereais em todo Moçambique com o apoio da inteligência
                artificial.
              </p>

              <div className="hero-buttons">
                <a href="#opportunities" className="primary-hero-button">
                  Explorar oportunidades
                  <ArrowRight size={18} />
                </a>

                <button
                  className="light-hero-button"
                  onClick={() => setChatOpen(true)}
                >
                  Perguntar à IA
                  <Bot size={17} />
                </button>
              </div>
            </div>

            <div className="hero-ai-card">
              <div className="ai-card-icon">
                <Bot size={21} />
              </div>

              <div>
                <strong>Cereal AI <span>✦</span></strong>
                <p>Pergunte, analise e tome decisões com apoio da IA.</p>
              </div>

              <button onClick={() => setChatOpen(true)}>
                Abrir assistente <ArrowUpRight size={14} />
              </button>
            </div>
          </div>

          <div className="container metrics-panel">
            <Metric
              icon={<Sprout />}
              label="Oportunidades activas"
              value="128"
              detail="+12 esta semana"
            />

            <Metric
              icon={<BarChart3 />}
              label="Volume potencial"
              value="1.42M t"
              detail="+18% vs mês anterior"
            />

            <Metric
              icon={<MapPin />}
              label="Províncias cobertas"
              value="11/11"
              detail="Todo o território nacional"
            />

            <Metric
              icon={<Wheat />}
              label="Cereais monitorados"
              value="05"
              detail="Milho, Arroz, Soja, Sorgo, Trigo"
            />

            <Metric
              icon={<CloudSun />}
              label="Actualização de dados"
              value="Diária"
              detail="Fontes oficiais e locais"
            />
          </div>
        </section>

        {/* OPPORTUNITIES */}
        <section id="opportunities" className="section opportunities-section">
          <div className="container">
            <SectionHeading
              icon={<Sprout />}
              kicker="EXPLORAR"
              title="Oportunidades em destaque"
              action="Ver todas as oportunidades"
            />

            <div className="opportunities-grid">
              {opportunities.map((item) => (
                <OpportunityCard key={item.id} item={item} />
              ))}
            </div>

            <div className="carousel-controls">
              <button>
                <ChevronLeft size={17} />
              </button>
              <button>
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        </section>

        {/* PROVINCES */}
        <section className="province-section" id="production">
          <div className="container">
            <div className="province-layout">
              <div className="province-intro">
                <div className="section-icon-title">
                  <Map size={22} />
                  <h2>Explore por província</h2>
                </div>

                <p>
                  Seleccione uma província para descobrir as oportunidades
                  agrícolas disponíveis na região.
                </p>

                <div className="province-select">
                  <select
                    value={selectedProvince}
                    onChange={(e) => setSelectedProvince(e.target.value)}
                  >
                    {provinces.map((province) => (
                      <option key={province}>{province}</option>
                    ))}
                  </select>
                  <ChevronDown size={16} />
                </div>

                <div className="legend">
                  <LegendItem color="dark" text="Muito alto potencial" />
                  <LegendItem color="green" text="Alto potencial" />
                  <LegendItem color="yellow" text="Médio potencial" />
                  <LegendItem color="gray" text="Baixo potencial" />
                </div>

                <button className="dark-button">
                  Ver mapa completo
                  <ArrowUpRight size={16} />
                </button>
              </div>

              <ProvinceMap
                selectedProvince={selectedProvince}
                setSelectedProvince={setSelectedProvince}
              />

              <div className="province-detail">
                <div>
                  <p className="small-label">PROVÍNCIA SELECCIONADA</p>
                  <h3>{selectedProvince}</h3>
                  <p className="opportunity-count">
                    23 oportunidades activas
                  </p>
                </div>

                <div className="province-crops">
                  <ProvinceCrop
                    icon="🌽"
                    name="Milho"
                    opportunities="12 oportunidades"
                  />
                  <ProvinceCrop
                    icon="🌾"
                    name="Arroz"
                    opportunities="6 oportunidades"
                  />
                  <ProvinceCrop
                    icon="🌱"
                    name="Soja"
                    opportunities="3 oportunidades"
                  />
                  <ProvinceCrop
                    icon="🌾"
                    name="Sorgo"
                    opportunities="2 oportunidades"
                  />
                </div>

                <div className="province-photo">
                  <img
                    src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=900&q=85"
                    alt="Agricultora trabalhando numa plantação"
                  />

                  <div className="province-photo-gradient" />
                </div>

                <button className="province-explore">
                  Explorar {selectedProvince}
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* MARKET INSIGHTS */}
        <section className="section insights-section" id="markets">
          <div className="container">
            <div className="insights-grid">
              <div className="market-insights-card">
                <div className="section-icon-title">
                  <LineChart size={21} />
                  <h3>Insights do mercado</h3>
                </div>

                <Insight
                  icon={<TrendingUp />}
                  title="Demanda por milho"
                  text="Aumentou 24% nas últimas 4 semanas"
                />

                <Insight
                  icon={<BarChart3 />}
                  title="Preço do arroz"
                  text="Estável com tendência de alta"
                />

                <Insight
                  icon={<Globe2 />}
                  title="Exportações"
                  text="+18% comparado ao mês anterior"
                />

                <a href="#analysis" className="text-link">
                  Ver todas as análises <ArrowRight size={15} />
                </a>
              </div>

              <div className="decision-card" id="analysis">
                <div className="decision-image" />

                <div className="decision-content">
                  <p className="small-label">AGRO INTELLIGENCE</p>

                  <h2>
                    Decisões melhores,
                    <br />
                    colheitas maiores.
                  </h2>

                  <p>
                    Junte-se a agricultores, cooperativas e investidores
                    que já usam dados e IA para crescer.
                  </p>

                  <div className="decision-stats">
                    <div>
                      <strong>+2.5K</strong>
                      <span>Utilizadores activos</span>
                    </div>
                    <div>
                      <strong>+500K t</strong>
                      <span>Cereais movimentados</span>
                    </div>
                    <div>
                      <strong>98%</strong>
                      <span>Satisfação dos utilizadores</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="testimonial-card">
                <Quote size={28} />

                <blockquote>
                  A plataforma ajudou a nossa cooperativa a identificar
                  as melhores oportunidades e aumentar nossa produção em
                  35%.
                </blockquote>

                <div className="testimonial-author">
                  <div className="author-avatar">JA</div>
                  <div>
                    <strong>José António</strong>
                    <span>Cooperativa de Nampula</span>
                  </div>
                </div>

                <div className="testimonial-controls">
                  <button>
                    <ChevronLeft size={14} />
                  </button>

                  <div className="testimonial-dots">
                    <span className="selected" />
                    <span />
                    <span />
                  </div>

                  <button>
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TRUST */}
        <section className="trust-section">
          <div className="container trust-grid">
            <TrustItem
              icon={<ShieldCheck />}
              title="Dados confiáveis"
              text="Fontes oficiais e verificadas"
            />

            <TrustItem
              icon={<Bot />}
              title="IA avançada"
              text="Análises inteligentes"
            />

            <TrustItem
              icon={<MapPin />}
              title="Cobertura nacional"
              text="Todo Moçambique"
            />

            <TrustItem
              icon={<CloudSun />}
              title="Actualização diária"
              text="Informação sempre actual"
            />

            <TrustItem
              icon={<ShieldCheck />}
              title="Segurança de dados"
              text="Protegemos sua informação"
            />
          </div>
        </section>

        {/* NEWS */}
        <section className="section news-section" id="resources">
          <div className="container">
            <SectionHeading
              kicker="INFORMAÇÃO"
              title="Notícias & Recursos"
              action="Ver todos"
            />

            <div className="news-grid">
              {news.map((item) => (
                <article className="news-card" key={item.title}>
                  <div className="news-image">
                    <img src={item.image} alt="" />
                  </div>

                  <div className="news-body">
                    <div className="news-meta">
                      <span>{item.date}</span>
                    </div>

                    <h3>{item.title}</h3>

                    <span className="news-category">{item.category}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer" id="about">
        <div className="container footer-main">
          <div className="footer-brand">
            <a href="#top" className="brand footer-logo">
              <div className="brand-mark footer-mark">
                <Leaf size={28} />
              </div>

              <div className="brand-name">
                <strong>Agro</strong>
                <span>Bussiness</span>
              </div>
            </a>

            <p>
              Inteligência para transformar dados em oportunidades
              e o agro em crescimento.
            </p>

            <div className="social-links">
              <button>f</button>
              <button>𝕏</button>
              <button>in</button>
              <button>▶</button>
            </div>
          </div>

          <FooterColumn
            title="Plataforma"
            links={[
              "Oportunidades",
              "Mercados",
              "Produção",
              "Análises",
              "Recursos",
            ]}
          />

          <FooterColumn
            title="Empresa"
            links={[
              "Sobre nós",
              "Como funciona",
              "Parcerias",
              "Contacto",
              "FAQ",
            ]}
          />

          <FooterColumn
            title="Legal"
            links={[
              "Termos de uso",
              "Privacidade",
              "Política de dados",
            ]}
          />

          <div className="footer-contact">
            <h4>Contacto</h4>
            <p>Email: contacto@agrobussiness.co.mz</p>
            <p>Telefone: +258 84 123 4567</p>
            <p>Maputo, Moçambique</p>
          </div>
        </div>

        <div className="footer-bottom container">
          <p>
            DESENVOLVIDO COM MUITA HUMILDADE E APREÇO ÀS TECNOLOGIAS
            EMERGENTES, POR MIGUEL JACINTO NCUNA
            <span className="fingerprint">☝</span>
          </p>
        </div>
      </footer>

      {/* FLOATING AI */}
      <div className={`floating-ai ${chatOpen ? "chat-open" : ""}`}>
        {chatOpen && (
          <div className="ai-chat-window">
            <div className="chat-header">
              <div>
                <div className="chat-avatar">
                  <Bot size={18} />
                </div>
                <div>
                  <strong>Cereal AI</strong>
                  <span>
                    <i /> Online
                  </span>
                </div>
              </div>

              <button onClick={() => setChatOpen(false)}>
                <X size={17} />
              </button>
            </div>

            <div className="chat-body">
              <div className="ai-message">
                Olá! 👋 Sou o Cereal AI.
                <br />
                Posso ajudar-te a explorar oportunidades,
                analisar mercados e compreender dados agrícolas.
              </div>

              <div className="suggestion-list">
                <button>
                  Qual a melhor oportunidade em Nampula?
                </button>

                <button>
                  Compare milho e arroz.
                </button>

                <button>
                  Quais províncias têm maior potencial?
                </button>
              </div>
            </div>

            <div className="chat-input">
              <input placeholder="Pergunte qualquer coisa..." />
              <button>
                <ArrowUpRight size={17} />
              </button>
            </div>
          </div>
        )}

        {!chatOpen && (
          <button className="floating-ai-button" onClick={() => setChatOpen(true)}>
            <span className="ai-online-dot" />
            <Bot size={24} />
          </button>
        )}
      </div>
    </div>
  );
}

function Metric({ icon, label, value, detail }) {
  return (
    <div className="metric">
      <div className="metric-icon">{icon}</div>

      <div>
        <span>{label}</span>
        <strong>{value}</strong>
        <small>{detail}</small>
      </div>
    </div>
  );
}

function SectionHeading({ icon, kicker, title, action }) {
  return (
    <div className="section-heading">
      <div>
        {icon && <div className="heading-icon">{icon}</div>}
        {kicker && <p className="section-kicker">{kicker}</p>}
        <h2>{title}</h2>
      </div>

      {action && (
        <a href="#opportunities" className="heading-action">
          {action}
          <ArrowRight size={16} />
        </a>
      )}
    </div>
  );
}

function OpportunityCard({ item }) {
  return (
    <article className="opportunity-card">
      <div className="opportunity-image">
        <img src={item.image} alt={`Produção de ${item.crop}`} />

        <span className={`opportunity-status ${item.statusType}`}>
          {item.status}
        </span>
      </div>

      <div className="opportunity-content">
        <div className="crop-title">
          <span className="crop-icon">{item.icon}</span>
          <div>
            <h3>{item.crop}</h3>
            <p>
              <MapPin size={12} />
              {item.province}
            </p>
          </div>
        </div>

        <div className="opportunity-data">
          <div>
            <span>Produção estimada</span>
            <strong>{item.production}</strong>
          </div>

          <div>
            <span>Preço estimado</span>
            <strong>{item.price}</strong>
          </div>

          <div>
            <span>Tendência</span>
            <strong className="trend">
              <TrendingUp size={12} />
              {item.trend}
            </strong>
          </div>
        </div>

        <button className="details-button">
          Ver detalhes
          <ArrowRight size={15} />
        </button>
      </div>
    </article>
  );
}

function LegendItem({ color, text }) {
  return (
    <div className="legend-item">
      <span className={`legend-dot ${color}`} />
      <span>{text}</span>
    </div>
  );
}

function ProvinceCrop({ icon, name, opportunities }) {
  return (
    <div className="province-crop">
      <span>{icon}</span>
      <div>
        <strong>{name}</strong>
        <small>{opportunities}</small>
      </div>
    </div>
  );
}

function ProvinceMap({ selectedProvince, setSelectedProvince }) {
  const positions = [
    { name: "Niassa", x: 60, y: 14 },
    { name: "Cabo Delgado", x: 76, y: 13 },
    { name: "Nampula", x: 73, y: 30 },
    { name: "Tete", x: 49, y: 38 },
    { name: "Zambézia", x: 61, y: 42 },
    { name: "Manica", x: 43, y: 56 },
    { name: "Sofala", x: 58, y: 57 },
    { name: "Inhambane", x: 64, y: 72 },
    { name: "Gaza", x: 45, y: 76 },
    { name: "Maputo", x: 52, y: 91 },
  ];

  return (
    <div className="map-wrapper">
      <div className="map-shape">
        <div className="map-glow" />

        {positions.map((province) => (
          <button
            key={province.name}
            className={`map-province ${
              selectedProvince === province.name ? "selected" : ""
            }`}
            style={{
              left: `${province.x}%`,
              top: `${province.y}%`,
            }}
            onClick={() => setSelectedProvince(province.name)}
          >
            {province.name}
          </button>
        ))}

        <div className="map-northern-extension" />
        <div className="map-southern-extension" />
      </div>

      <div className="map-tooltip">
        <span>Província seleccionada</span>
        <strong>{selectedProvince}</strong>
        <small>23 oportunidades</small>
      </div>
    </div>
  );
}

function Insight({ icon, title, text }) {
  return (
    <div className="insight-item">
      <div>{icon}</div>
      <p>
        <strong>{title}</strong>
        <span>{text}</span>
      </p>
    </div>
  );
}

function TrustItem({ icon, title, text }) {
  return (
    <div className="trust-item">
      <div>{icon}</div>
      <p>
        <strong>{title}</strong>
        <span>{text}</span>
      </p>
    </div>
  );
}

function FooterColumn({ title, links }) {
  return (
    <div className="footer-column">
      <h4>{title}</h4>

      {links.map((link) => (
        <a href="#top" key={link}>
          {link}
        </a>
      ))}
    </div>
  );
}

export default App;