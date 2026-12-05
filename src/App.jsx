import { useEffect, useRef, useState } from 'react'
import { Menu, X, Mic, ChevronDown, Check, Ban, ArrowRight, Download, Layers, Dumbbell, BookOpen, CalendarDays, Gift } from 'lucide-react'
import { nav, pains, chapters, bonuses, method, forYou, notForYou, faq } from './data.js'
import { PRICE, CONTACT, buyHref } from './config.js'

const pad = n => String(n).padStart(2, '0')

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { threshold: 0.12 })
    io.observe(ref.current); return () => io.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${on ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>
}
const Eq = ({ n = 24, className = '' }) => (
  <div className={`eq ${className}`} aria-hidden="true">{Array.from({ length: n }, (_, i) => <i key={i} style={{ animationDelay: `${(i * 137) % 900}ms`, animationDuration: `${700 + (i * 53) % 700}ms` }} />)}</div>
)
const Buy = ({ children, ghost, href = buyHref, ...p }) => (
  <a className={`btn ${ghost ? 'ghost' : ''}`} href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})} {...p}>{children}{!ghost && <ArrowRight size={18} />}</a>
)
const Book = ({ className = '' }) => (
  <div className={`book3d ${className}`}><div className="book"><img src="/capa.jpg" alt="Capa do ebook DO ZERO AO MC — O Manual da Rima" width="494" height="878" loading="eager" /></div><div className="glow" /></div>
)

function Header() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  useEffect(() => { const f = () => setSolid(scrollY > 20); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  return (
    <header className={`header ${solid || open ? 'solid' : ''}`}>
      <div className="wrap bar">
        <a href="#inicio" className="logo" onClick={() => setOpen(false)}>DO ZERO <span>AO</span> <b>MC</b></a>
        <nav className={`menu ${open ? 'open' : ''}`}>
          {nav.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{l}</a>)}
          <Buy className="mbuy" onClick={() => setOpen(false)}>COMPRAR</Buy>
        </nav>
        <Buy className="hbuy">COMPRAR</Buy>
        <button className="burger" aria-label={open ? 'Fechar menu' : 'Abrir menu'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
    </header>
  )
}

const Hero = () => (
  <section id="inicio" className="hero">
    <div className="wrap hero-grid">
      <div>
        <p className="kicker">MANUAL DE TREINO · FREESTYLE</p>
        <h1>DO ZERO <span className="ao">AO</span> <em>MC</em></h1>
        <h2>Aprenda a rimar, construir respostas e dominar as batalhas.</h2>
        <p className="lead">Um manual prático para desenvolver suas habilidades, encontrar rimas mais rápido, construir punchlines e evoluir no freestyle, mesmo começando do absoluto zero.</p>
        <div className="cta-row"><Buy>QUERO COMEÇAR A RIMAR</Buy><Buy ghost href="#manual">CONHECER O MANUAL</Buy></div>
        <Eq n={28} className="hero-eq" />
      </div>
      <Book />
    </div>
  </section>
)

const Problem = () => (
  <section className="sec alt" id="problema"><div className="wrap">
    <Reveal><h2 className="title">VOCÊ TEM VONTADE DE RIMAR, <em>MAS TRAVA NA HORA?</em></h2></Reveal>
    <div className="grid pains">{pains.map((p, i) => <Reveal key={i} delay={i * 60}><div className="card pain"><Mic size={22} /><p>{p}</p></div></Reveal>)}</div>
    <Reveal><p className="callout">O problema nem sempre é falta de talento. Muitas habilidades podem ser desenvolvidas com <b>técnica, prática e constância</b>.</p></Reveal>
  </div></section>
)

const stats = [[BookOpen, '12', 'capítulos completos'], [Dumbbell, '✓', 'exercícios práticos'], [Layers, '✓', 'exemplos originais, demonstrações e análises'], [CalendarDays, '30', 'dias de plano de treino'], [Gift, '5', 'bônus complementares']]
const Solution = () => (
  <section className="sec" id="manual"><div className="wrap">
    <Reveal><p className="kicker">O MANUAL</p><h2 className="title">CHEGOU A HORA DE DESENVOLVER <em>SUA MENTE DE MC.</em></h2>
      <p className="lead wide">O DO ZERO AO MC é um manual de treinamento prático, desenvolvido para ensinar de forma progressiva: dos fundamentos às estratégias mais avançadas. Não é um livro para ler e guardar. Você vai rimar em voz alta, escrever, errar, gravar e repetir.</p></Reveal>
    <div className="stats">{stats.map(([I, n, t], i) => <Reveal key={t} delay={i * 60}><div className="card stat"><I size={20} /><strong>{n}</strong><span>{t}</span></div></Reveal>)}</div>
  </div></section>
)

const Chapters = () => (
  <section className="sec alt" id="conteudo"><div className="wrap">
    <Reveal><p className="kicker">O QUE VOCÊ VAI APRENDER</p><h2 className="title">12 CAPÍTULOS. <em>DA PRIMEIRA RIMA AO DESAFIO FINAL.</em></h2></Reveal>
    <div className="grid chapters">{chapters.map(([t, d], i) => (
      <Reveal key={t} delay={(i % 3) * 70}><article className="card chapter"><span className="num">{pad(i + 1)}</span><h3>{t}</h3><p>{d}</p></article></Reveal>))}</div>
  </div></section>
)

const Bonus = () => (
  <section className="sec" id="bonus"><div className="wrap">
    <Reveal><p className="kicker">5 BÔNUS INCLUÍDOS</p><h2 className="title">E AINDA <em>TEM MAIS.</em></h2></Reveal>
    <div className="grid bonus">{bonuses.map(([t, d, tag], i) => (
      <Reveal key={t} delay={i * 70} className={`b${i + 1}`}><article className={`card bcard v${i + 1}`}><span className="tag">{tag}</span><small>BÔNUS {pad(i + 1)}</small><h3>{t}</h3><p>{d}</p></article></Reveal>))}</div>
  </div></section>
)

const Training = () => (
  <section className="sec alt" id="treino"><div className="wrap">
    <Reveal><p className="kicker">METODOLOGIA</p><h2 className="title">NÃO É SÓ PARA LER. <em>É PARA TREINAR.</em></h2>
      <p className="lead wide">Cada técnica do manual segue o mesmo caminho:</p></Reveal>
    <ol className="steps">{method.map((m, i) => <Reveal key={m} delay={i * 60}><li><span>{i + 1}</span>{m}</li></Reveal>)}</ol>
    <Reveal><div className="plan card">
      <div className="plan-n">30<small>DIAS</small></div>
      <div><h3>O PLANO DE 30 DIAS</h3><p>O capítulo 11 coloca tudo em prática: um plano diário de 20 a 60 minutos, em que cada dia tem objetivo, instrução, tempo e critério para avaliar. Você precisa de um caderno, um gravador, beats instrumentais e um cronômetro.</p></div>
      <Eq n={18} className="plan-eq" />
    </div></Reveal>
  </div></section>
)

const Audience = () => (
  <section className="sec" id="para-quem"><div className="wrap">
    <Reveal><h2 className="title">PARA QUEM É <em>ESSE MANUAL?</em></h2></Reveal>
    <div className="grid two">
      <Reveal><div className="card yes"><h3>É PARA VOCÊ QUE:</h3><ul>{forYou.map(x => <li key={x}><Check size={20} />{x}</li>)}</ul></div></Reveal>
      <Reveal delay={90}><div className="card no"><h3>NÃO É PARA QUEM:</h3><ul>{notForYou.map(x => <li key={x}><Ban size={20} />{x}</li>)}</ul></div></Reveal>
    </div>
  </div></section>
)

const Offer = () => (
  <section className="sec offer" id="preco"><div className="wrap offer-grid">
    <Reveal><Book className="small" /></Reveal>
    <Reveal delay={100}>
      <p className="kicker">SEU PRÓXIMO PASSO</p>
      <h2 className="title">SEU PRÓXIMO PASSO <em>COMEÇA AQUI.</em></h2>
      <h3 className="pname">DO ZERO AO MC — O MANUAL DA RIMA</h3>
      <ul className="facts">
        {[['Produto digital em PDF'], ['101 páginas'], ['12 capítulos'], ['5 bônus'], ['Exercícios e treinamento prático']].map(([f]) => <li key={f}><Check size={18} />{f}</li>)}
      </ul>
      <div className="price card"><small>INVESTIMENTO</small><strong>{PRICE}</strong></div>
      <Buy>QUERO MEU MANUAL AGORA</Buy>
      <p className="note"><Download size={14} /> Pagamento e entrega pelo checkout da Kiwify.</p>
    </Reveal>
  </div></section>
)

function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section className="sec alt" id="faq"><div className="wrap narrow">
      <Reveal><h2 className="title">PERGUNTAS <em>FREQUENTES</em></h2></Reveal>
      {faq.map(([q, a], i) => (
        <div key={q} className={`qa ${open === i ? 'open' : ''}`}>
          <button aria-expanded={open === i} aria-controls={`a${i}`} onClick={() => setOpen(open === i ? -1 : i)}>{q}<ChevronDown /></button>
          <div className="ans" id={`a${i}`}><div><p>{a}</p></div></div>
        </div>))}
    </div></section>
  )
}

const Final = () => (
  <section className="final"><Eq n={60} className="final-eq" /><div className="wrap center">
    <Reveal><h2 className="title big">TODA LENDA COMEÇOU COM <em>UMA PRIMEIRA RIMA.</em></h2>
      <p className="lead">Você não precisa começar sendo o melhor. Precisa começar treinando.</p>
      <Buy>COMEÇAR MINHA EVOLUÇÃO</Buy></Reveal>
  </div></section>
)

const Footer = () => (
  <footer className="footer"><div className="wrap foot">
    <div><a href="#inicio" className="logo">DO ZERO <span>AO</span> <b>MC</b></a><p>O Manual da Rima · Manual de treino de freestyle. Produto digital em PDF, 101 páginas.</p></div>
    <div><h4>Navegação</h4>{nav.map(([l, h]) => <a key={h} href={h}>{l}</a>)}</div>
    <div><h4>Contato e informações</h4><span>{CONTACT}</span><a href="#">Termos de uso</a><a href="#">Política de privacidade</a></div>
  </div><p className="copy">© {new Date().getFullYear()} DO ZERO AO MC. Os resultados dependem da prática de cada pessoa; nenhuma técnica garante vitória em batalhas.</p></footer>
)

export default function App() {
  return (<><Header /><main><Hero /><Problem /><Solution /><Chapters /><Bonus /><Training /><Audience /><Offer /><FAQ /><Final /></main><Footer /></>)
}
