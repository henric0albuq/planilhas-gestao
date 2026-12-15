import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  Check,
  ChevronDown,
  CircleHelp,
  Clock3,
  Instagram,
  Mail,
  Menu,
  MessageCircle,
  MoveUpRight,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { benefits, faqs, processSteps } from "./data/content";
import { contact } from "./data/contact";
import { pricing, services } from "./data/services";
import TiltCard from "./components/TiltCard";
import { gsap, ScrollTrigger, SplitText } from "./lib/gsap";

const Chart3D = lazy(() => import("./components/Chart3D"));

function Brand() {
  return (
    <a className="brand" href="#inicio" aria-label="TRIA+ Soluções Digitais, início">
      <img src="/logo-tria.png" alt="TRIA+ Soluções Digitais" />
    </a>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const nav = [
    ["Quem sou", "#quem-sou-eu"],
    ["Serviços", "#servicos"],
    ["Como funciona", "#processo"],
    ["Painéis", "#paineis"],
    ["Contato", "#contato"],
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="container header-inner">
        <Brand />
        <nav className={`desktop-nav${menuOpen ? " is-open" : ""}`} aria-label="Navegação principal">
          {nav.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a className="button button--small button--primary nav-mobile-cta" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={16} aria-hidden="true" />
            Falar no WhatsApp
          </a>
        </nav>
        <a className="button button--small button--outline header-cta" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
          <MessageCircle size={16} aria-hidden="true" />
          Falar no WhatsApp
          <MoveUpRight size={14} aria-hidden="true" />
        </a>
        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  );
}

function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline";
  external?: boolean;
  className?: string;
}) {
  return (
    <a
      className={`button button--${variant} ${className}`}
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  id,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  id?: string;
}) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="split-heading" id={id}>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero section-shell" id="inicio">
      <div className="hero-orb hero-orb--one" aria-hidden="true" />
      <div className="hero-orb hero-orb--two" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-kicker">
            <span className="status-dot" />
            PLANILHAS DE GESTÃO E FINANCEIRAS
          </div>
          <h1 className="hero-title split-heading">
            Organize suas finanças. Decida com <span className="gradient-text">clareza.</span>
          </h1>
          <p className="hero-description">
            Planilhas personalizadas, Power BI e controles sob medida para você ter fluxo de caixa,
            estoque e precificação na palma da mão.
          </p>
          <div className="hero-actions">
            <ButtonLink href={contact.whatsapp} external>
              <MessageCircle size={17} aria-hidden="true" />
              Falar no WhatsApp
              <ArrowRight size={16} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="#servicos" variant="outline">
              Ver serviços
              <ArrowDownRight size={17} aria-hidden="true" />
            </ButtonLink>
          </div>
          <div className="hero-reassurance">
            <span className="reassurance-icon"><ShieldCheck size={17} /></span>
            <span>Uma solução pensada para o dia a dia do seu negócio.</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-orbit visual-orbit--outer" aria-hidden="true" />
          <div className="visual-orbit visual-orbit--inner" aria-hidden="true" />
          <div className="visual-label visual-label--top"><span /> DADOS EM TEMPO REAL</div>
          <Suspense fallback={<div className="chart-placeholder" aria-hidden="true" />}>
            <Chart3D variant="hero" />
          </Suspense>
          <div className="floating-stat floating-stat--top">
            <span className="floating-stat-icon"><LineChartIcon /></span>
            <span><strong>Visão clara</strong><small>das suas finanças</small></span>
            <ArrowDownRight size={16} className="stat-arrow" />
          </div>
          <div className="floating-stat floating-stat--bottom">
            <span className="signal-bars"><i /><i /><i /><i /></span>
            <span><strong>Seu negócio</strong><small>em perspectiva</small></span>
            <span className="live-dot" />
          </div>
          <div className="visual-caption"><span className="caption-line" /> CONTROLE QUE VIRA DECISÃO</div>
        </div>
      </div>
      <a className="hero-scroll" href="#beneficios" aria-label="Rolar para conhecer os benefícios">
        <span>ROLE PARA EXPLORAR</span>
        <ArrowDown size={15} />
      </a>
    </section>
  );
}

function LineChartIcon() {
  return <ArrowDownRight size={17} aria-hidden="true" />;
}

function Benefits() {
  return (
    <section className="benefits-section" id="beneficios">
      <div className="container benefits-grid">
        {benefits.map(({ title, icon: Icon }, index) => (
          <div className="benefit-item reveal" key={title}>
            <span className="benefit-icon"><Icon size={19} strokeWidth={1.7} aria-hidden="true" /></span>
            <span>{title}</span>
            {index !== benefits.length - 1 && <span className="benefit-divider" aria-hidden="true" />}
          </div>
        ))}
      </div>
    </section>
  );
}

function Problem() {
  const problems = [
    { number: "01", title: "Falta de controle do caixa", text: "Entradas e saídas sem uma visão organizada dificultam entender a rotina financeira." },
    { number: "02", title: "Estoque sem acompanhamento", text: "Itens, lotes e validades podem passar despercebidos sem um controle acessível." },
    { number: "03", title: "Preço de venda no “achismo”", text: "Sem organizar custos e componentes, precificar fica mais difícil." },
  ];
  return (
    <section className="problem-section section-pad">
      <div className="container">
        <div className="problem-heading reveal">
          <SectionHeading
            eyebrow="O DESAFIO DA ROTINA"
            title={<>Sua gestão ainda está espalhada em papéis e planilhas soltas?</>}
            description="Quando cada informação fica em um lugar, acompanhar o negócio vira mais uma tarefa."
          />
          <span className="problem-mark" aria-hidden="true"><CircleHelp size={25} /></span>
        </div>
        <div className="problem-grid">
          {problems.map((problem) => (
            <TiltCard key={problem.number} className="problem-card reveal">
              <span className="problem-number">{problem.number}</span>
              <h3>{problem.title}</h3>
              <p>{problem.text}</p>
              <span className="problem-card-line" />
            </TiltCard>
          ))}
        </div>
        <div className="solution-turn reveal">
          <span className="solution-icon"><Sparkles size={19} /></span>
          <p><strong>A TRIA+ organiza o que importa.</strong> Criamos ferramentas sob medida para transformar informações soltas em uma rotina mais clara.</p>
          <ArrowDownRight size={21} className="solution-arrow" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about-section section-pad" id="quem-sou-eu">
      <div className="about-orb" aria-hidden="true" />
      <div className="container about-layout">
        <div className="about-visual reveal">
          <div className="about-photo-frame">
            <img
              src="/Retrato%20profissional%20com%20blazer%20preto.png"
              alt="Retrato profissional de Suyenne Carolina"
              loading="lazy"
            />
            <span className="about-photo-line" aria-hidden="true" />
          </div>
          <div className="about-experience-card">
            <strong>20<span>+</span></strong>
            <p>anos de experiência administrativa</p>
          </div>
        </div>
        <div className="about-copy reveal">
          <SectionHeading
            eyebrow="QUEM SOU EU"
            title={<>Olá! Sou <span className="gradient-text">Suyenne Carolina.</span></>}
          />
          <div className="about-text">
            <p>Tenho mais de 20 anos de experiência na área administrativa.</p>
            <p>
              Ao longo dessa trajetória, sempre tive uma paixão especial por encontrar maneiras de simplificar
              processos, otimizar tarefas e tornar a rotina das empresas mais eficiente.
            </p>
            <p>
              Foi assim que nasceu meu interesse pelo universo das planilhas, Google Sheets e do Excel,
              transformando essa paixão em soluções práticas para quem precisa de organização, mas não quer
              lidar com ferramentas complicadas.
            </p>
            <p>
              Hoje, desenvolvo planilhas automatizadas e personalizadas, com botões, gráficos e recursos que
              facilitam a gestão de diferentes atividades.
            </p>
          </div>
          <div className="about-tags" aria-label="Especialidades">
            <span><Check size={12} /> Planilhas personalizadas</span>
            <span><Check size={12} /> Automação</span>
            <span><Check size={12} /> Google Sheets e Excel</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="services-section section-pad" id="servicos">
      <div className="container">
        <SectionHeading
          eyebrow="SOLUÇÕES PARA O SEU DIA A DIA"
          title={<>Ferramentas simples. <span className="gradient-text">Gestão mais clara.</span></>}
          description="Escolha o que faz sentido para sua operação. Cada solução começa com uma conversa sobre a necessidade do seu negócio."
          align="center"
        />
        <div className="services-grid">
          {services.map(({ title, description, icon: Icon }, index) => (
            <TiltCard className="service-card reveal" key={title}>
              <div className="service-card-top">
                <span className="service-icon"><Icon size={21} strokeWidth={1.65} aria-hidden="true" /></span>
                <span className="service-index">0{index + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="service-card-arrow" aria-hidden="true"><ArrowDownRight size={16} /></span>
            </TiltCard>
          ))}
        </div>
        <div className="services-bottom reveal">
          <span>Não sabe qual solução escolher?</span>
          <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">Vamos conversar <ArrowRight size={15} /></a>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const cardRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLSpanElement>(null);
  const items = services.map((service) => service.title);

  useEffect(() => {
    const card = cardRef.current;
    if (!card || window.matchMedia("(pointer: coarse)").matches) return;
    const onMove = (event: PointerEvent) => {
      const bounds = card.getBoundingClientRect();
      glowRef.current?.style.setProperty("--mouse-x", `${event.clientX - bounds.left}px`);
      glowRef.current?.style.setProperty("--mouse-y", `${event.clientY - bounds.top}px`);
    };
    card.addEventListener("pointermove", onMove);
    return () => card.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section className="pricing-section section-pad" id="orcamento">
      <div className="pricing-backdrop" aria-hidden="true" />
      <div className="container">
        <div className="pricing-layout">
          <div className="pricing-intro reveal">
            <span className="eyebrow">TRANSPARÊNCIA DESDE O INÍCIO</span>
            <h2>Um investimento alinhado ao que você realmente precisa.</h2>
            <p>O primeiro passo é entender seu cenário. Conversamos sobre as prioridades e combinamos o escopo antes de começar.</p>
            <div className="pricing-note"><Clock3 size={17} /><span>Cobrança por hora, com escopo alinhado previamente.</span></div>
          </div>
          <article className="pricing-card reveal" ref={cardRef}>
            <span className="pricing-gradient-border" aria-hidden="true" />
            <span className="pricing-mouse-glow" aria-hidden="true" ref={glowRef} />
            <div className="pricing-card-content">
              <div className="pricing-card-top">
                <span className="eyebrow">{pricing.eyebrow}</span>
                <span className="pricing-badge"><Sparkles size={13} /> SOB MEDIDA</span>
              </div>
              <h3>{pricing.title}</h3>
              <p className="pricing-description">{pricing.description}</p>
              <div className="price-row"><strong>{pricing.amount}</strong><span>{pricing.unit}</span></div>
              <div className="pricing-separator" />
              <p className="pricing-list-label">Soluções que podem compor seu projeto:</p>
              <ul className="pricing-list">
                {items.map((item) => <li key={item}><span><Check size={13} /></span>{item}</li>)}
              </ul>
              <ButtonLink href={contact.whatsapp} external className="pricing-button">
                Solicitar orçamento <ArrowRight size={16} />
              </ButtonLink>
              <p className="pricing-footnote"><ShieldCheck size={14} /> Sem compromisso: vamos conversar sobre sua necessidade.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="process-section section-pad" id="processo">
      <div className="container process-layout">
        <div className="process-intro">
          <SectionHeading
            eyebrow="DO PRIMEIRO CONTATO À ENTREGA"
            title={<>Um processo claro, <span className="gradient-text">do começo ao fim.</span></>}
            description="Cada etapa é construída em conjunto, com alinhamento sobre o que será feito."
          />
          <a className="text-link" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
            Comece uma conversa <ArrowRight size={16} />
          </a>
        </div>
        <div className="process-timeline">
          <span className="timeline-track" aria-hidden="true"><span className="timeline-progress" /></span>
          {processSteps.map((step) => (
            <article className="process-step reveal" key={step.number}>
              <span className="process-step-dot"><i /></span>
              <span className="step-number">{step.number}</span>
              <div><h3>{step.title}</h3><p>{step.description}</p></div>
              <ArrowDownRight size={17} className="step-arrow" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const countRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const element = countRef.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (element) element.textContent = `${value}${suffix}`;
      return;
    }
    const counter = { current: 0 };
    const tween = gsap.to(counter, {
      current: value,
      duration: 1.7,
      ease: "power2.out",
      scrollTrigger: { trigger: element, start: "top 88%", once: true },
      onUpdate: () => {
        if (element) element.textContent = `${Math.round(counter.current)}${suffix}`;
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [suffix, value]);
  return <span ref={countRef}>0{suffix}</span>;
}

function Dashboards() {
  return (
    <section className="dashboard-section section-pad" id="paineis">
      <div className="dashboard-orb" aria-hidden="true" />
      <div className="container">
        <div className="dashboard-heading">
          <SectionHeading
            eyebrow="VISUALIZAÇÃO QUE AJUDA A ENTENDER"
            title={<>Seus números, <span className="gradient-text">em movimento.</span></>}
            description="Uma representação visual de como indicadores e tendências podem ficar mais fáceis de acompanhar."
            align="center"
          />
        </div>
        <div className="dashboard-frame reveal">
          <div className="dashboard-topbar">
            <div className="dashboard-brand"><span className="dashboard-brand-mark">T<span>+</span></span><strong>Painel de gestão</strong></div>
            <div className="dashboard-live"><span /> VISUALIZAÇÃO DEMONSTRATIVA</div>
            <span className="dashboard-period">Visão geral <ChevronDown size={14} /></span>
          </div>
          <div className="dashboard-content">
            <div className="dashboard-metrics">
              <div className="metric-card"><span>FLUXO DE CAIXA</span><strong><Counter value={24} suffix="%" /></strong><small>Exemplo ilustrativo</small><span className="metric-sparkline">⌁</span></div>
              <div className="metric-card"><span>ITENS EM ESTOQUE</span><strong><Counter value={138} /></strong><small>Exemplo ilustrativo</small><span className="metric-sparkline metric-sparkline--two">⌁</span></div>
              <div className="metric-card"><span>DESPESAS MAPEADAS</span><strong><Counter value={86} suffix="%" /></strong><small>Exemplo ilustrativo</small><span className="metric-sparkline metric-sparkline--three">⌁</span></div>
            </div>
            <div className="dashboard-chart-area">
              <div className="chart-labels"><span>VISÃO DE INDICADORES</span><span className="chart-legend"><i /> Dados ilustrativos</span></div>
              <Suspense fallback={<div className="chart-placeholder" aria-hidden="true" />}>
                <Chart3D variant="dashboard" />
              </Suspense>
              <div className="chart-months"><span>JAN</span><span>FEV</span><span>MAR</span><span>ABR</span><span>MAI</span><span>JUN</span><span>JUL</span></div>
            </div>
          </div>
          <div className="dashboard-disclaimer"><ShieldCheck size={14} /> Ilustração demonstrativa. Os indicadores e valores não representam resultados de clientes.</div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section className="faq-section section-pad" id="faq">
      <div className="container faq-layout">
        <div className="faq-intro">
          <SectionHeading
            eyebrow="DÚVIDAS FREQUENTES"
            title={<>O que você precisa saber <span className="gradient-text">antes de começar.</span></>}
            description="Se ainda ficou alguma dúvida, fale com a gente. Estamos por aqui."
          />
          <a className="faq-contact" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
            <span className="faq-contact-icon"><MessageCircle size={18} /></span>
            <span><strong>Prefere conversar?</strong><small>Chame a TRIA+ no WhatsApp</small></span>
            <ArrowDownRight size={17} />
          </a>
        </div>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <details className="faq-item" key={faq.question} open={index === 0}>
              <summary><span className="faq-count">0{index + 1}</span><span>{faq.question}</span><span className="faq-toggle"><ChevronDown size={17} /></span></summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="final-cta section-pad" id="contato">
      <div className="cta-orb cta-orb--left" aria-hidden="true" />
      <div className="cta-orb cta-orb--right" aria-hidden="true" />
      <div className="container final-cta-inner">
        <span className="eyebrow"><span className="status-dot" /> SEU PRÓXIMO PASSO COMEÇA AQUI</span>
        <h2 className="split-heading">Pronto para organizar <span className="gradient-text">seu negócio?</span></h2>
        <p>Conte para a gente o que sua gestão precisa. Vamos pensar juntos em uma solução sob medida.</p>
        <div className="hero-actions">
          <ButtonLink href={contact.whatsapp} external><MessageCircle size={17} /> Falar no WhatsApp <ArrowRight size={16} /></ButtonLink>
          <ButtonLink href={contact.emailHref} external variant="outline"><Mail size={17} /> Enviar um e-mail</ButtonLink>
        </div>
        <span className="cta-decoration" aria-hidden="true">TRIA<span>+</span></span>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-block">
            <Brand />
            <p>Gestão mais clara para negócios que querem organizar a rotina e decidir com confiança.</p>
            <a className="instagram-link" href={contact.instagram} target="_blank" rel="noopener noreferrer">
              <Instagram size={15} /> {contact.instagramHandle} <MoveUpRight size={13} />
            </a>
          </div>
          <div className="footer-column"><span className="footer-label">NAVEGUE</span><a href="#quem-sou-eu">Quem sou</a><a href="#servicos">Serviços</a><a href="#processo">Como funciona</a><a href="#paineis">Painéis</a><a href="#faq">Perguntas frequentes</a></div>
          <div className="footer-column"><span className="footer-label">FALE COM A GENTE</span><a href={contact.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={15} /> {contact.phone}</a><a href={contact.emailHref} target="_blank" rel="noopener noreferrer"><Mail size={15} /> {contact.email}</a></div>
          <div className="footer-action"><span>Vamos organizar sua gestão?</span><a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="footer-cta">Iniciar conversa <ArrowRight size={15} /></a></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} TRIA+ Soluções Digitais. Todos os direitos reservados.</span><span>Feito para dar clareza à sua gestão <span className="footer-heart">✳</span></span></div>
      </div>
    </footer>
  );
}

function WhatsAppFloat() {
  return (
    <a className="whatsapp-float" href={contact.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Falar com a TRIA+ pelo WhatsApp">
      <span className="whatsapp-float-pulse" aria-hidden="true" />
      <MessageCircle size={22} fill="currentColor" />
      <span className="whatsapp-float-label">Fale com a TRIA+</span>
    </a>
  );
}

export default function App() {
  const appRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = appRef.current;
    if (!root) return;
    let media: ReturnType<typeof gsap.matchMedia> | undefined;
    const context = gsap.context(() => {
      media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const splits: SplitText[] = [];
        root.querySelectorAll<HTMLElement>(".split-heading").forEach((heading) => {
          const split = new SplitText(heading, { type: "lines,words", linesClass: "split-line" });
          splits.push(split);
          gsap.from(split.words, {
            yPercent: 110,
            rotationZ: 1.5,
            opacity: 0,
            duration: 1,
            stagger: 0.035,
            ease: "power4.out",
            scrollTrigger: heading.classList.contains("hero-title")
              ? undefined
              : { trigger: heading, start: "top 80%", once: true },
          });
        });

        gsap.from(".hero-copy > *", {
          y: 22,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          delay: 0.12,
        });
        gsap.from(".hero-visual > *", {
          y: 18,
          opacity: 0,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
          delay: 0.25,
        });
        gsap.utils.toArray<HTMLElement>(".reveal:not(.service-card)").forEach((element) => {
          gsap.from(element, {
            y: 32,
            opacity: 0,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true },
          });
        });
        ScrollTrigger.batch(".service-card", {
          start: "top 89%",
          once: true,
          onEnter: (elements) =>
            gsap.from(elements, { y: 28, opacity: 0, stagger: 0.08, duration: 0.65, ease: "power3.out" }),
        });

        const timeline = root.querySelector<HTMLElement>(".timeline-progress");
        const track = root.querySelector<HTMLElement>(".process-timeline");
        if (timeline && track) {
          gsap.fromTo(
            timeline,
            { scaleY: 0, transformOrigin: "top center" },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: { trigger: track, start: "top 65%", end: "bottom 75%", scrub: 0.7 },
            },
          );
        }
        gsap.utils.toArray<HTMLElement>(".hero-orb, .cta-orb").forEach((orb, index) => {
          gsap.to(orb, {
            y: index % 2 === 0 ? -70 : 55,
            ease: "none",
            scrollTrigger: { trigger: orb.parentElement, start: "top bottom", end: "bottom top", scrub: 1.2 },
          });
        });
        return () => splits.forEach((split) => split.revert());
      });
    }, root);
    return () => {
      media?.revert();
      context.revert();
    };
  }, []);

  return (
    <div ref={appRef}>
      <Header />
      <main>
        <Hero />
        <Benefits />
        <Problem />
        <About />
        <Services />
        <Pricing />
        <Process />
        <Dashboards />
        <FAQ />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
