import { ArrowRight, ArrowUpRight, Check, MoveUpRight, Play, ShieldCheck, Sparkles, Target, Workflow } from "lucide-react";
import { Header, Services, EquipmentRental, ContactSection, Footer } from "./components";

export default function Home() {
  return <>
    <Header />
    <main>
      <section className="hero" id="home">
        <div className="hero-grid-bg"/>
        <div className="container hero-inner">
          <div className="hero-content">
            <div className="eyebrow"><span/> TECHNOLOGY. PRODUCTION. POSSIBILITIES.</div>
            <h1>We make big<br/>ideas <span>happen.</span></h1>
            <p className="hero-lede">The right technology. The right expertise. One team to bring your ideas to life.</p>
            <div className="hero-actions">
              <a href="#services" className="button-primary">Explore what we do <ArrowRight size={17}/></a>
              <a href="#about" className="button-quiet">Discover Aysky <ArrowUpRight size={17}/></a>
            </div>
            <div className="hero-proof"><div className="proof-icon"><Check size={16}/></div><span>Practical solutions. Professional execution.</span></div>
          </div>
          <div className="hero-visual" aria-label="Abstract technology-inspired visual">
            <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/>
            <div className="visual-core"><div className="core-mark">A<span>.</span></div><div className="core-line"/></div>
            <div className="float-card card-a"><span className="float-icon"><Sparkles size={17}/></span><span><b>Creative thinking</b><small>Ideas into impact</small></span></div>
            <div className="float-card card-b"><span className="float-icon gold"><Workflow size={17}/></span><span><b>Technical expertise</b><small>Built to perform</small></span></div>
            <div className="visual-caption"><span>01 — 06</span><span>ONE CREATIVE TECHNOLOGY PARTNER</span></div>
          </div>
        </div>
        <div className="container hero-bottom"><span>BUILT FOR WHAT&apos;S NEXT</span><span className="scroll-cue">SCROLL TO EXPLORE <span>↓</span></span></div>
      </section>

      <section className="intro-section" id="about">
        <div className="container intro-layout">
          <div className="section-index"><span>01</span><span className="index-line"/> WHO WE ARE</div>
          <div className="intro-main">
            <h2>More than a service provider.<br/><span>Your partner in making it work.</span></h2>
            <div className="intro-bottom"><p>Aysky Technologies brings together equipment, technical expertise and creative production to help individuals and businesses deliver with confidence. From the first idea to the final output, we make complex things feel simpler.</p><a className="text-link" href="#contact">Get to know us <ArrowUpRight size={17}/></a></div>
          </div>
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="container">
          <div className="section-heading">
            <div><div className="section-index"><span>02</span><span className="index-line"/> WHAT WE DO</div><h2>Everything you need.<br/><span>All in one place.</span></h2></div>
            <p>From equipment and production to print and technology, our services are designed to work together — and work for you.</p>
          </div>
          <Services/>
          <div className="services-foot"><span>06 SERVICE AREAS / ONE COMMITTED TEAM</span><a href="#contact">Need something else? Talk to us <ArrowUpRight size={16}/></a></div>
        </div>
      </section>

      <EquipmentRental/>

      <section className="difference-section">
        <div className="container difference-layout">
          <div className="difference-copy"><div className="section-index"><span>03</span><span className="index-line"/> THE AYSKY APPROACH</div><h2>Good work starts<br/>with <span>the right team.</span></h2><p>We believe great results come from combining the right tools with people who know how to use them. That&apos;s why we focus on practical solutions, clear communication and dependable execution.</p><a href="#contact" className="text-link">Let&apos;s work together <ArrowUpRight size={17}/></a></div>
          <div className="principles">
            <div className="principle"><span className="principle-icon"><Target/></span><div><span>01 / PURPOSE</span><h3>Solutions with intention</h3><p>We start by understanding what you want to achieve, then shape the support around it.</p></div></div>
            <div className="principle"><span className="principle-icon"><ShieldCheck/></span><div><span>02 / QUALITY</span><h3>Professional by design</h3><p>We value preparation, attention to detail and work that reflects well on your brand.</p></div></div>
            <div className="principle"><span className="principle-icon"><Workflow/></span><div><span>03 / COLLABORATION</span><h3>One connected experience</h3><p>Multiple capabilities, coordinated around your project and your priorities.</p></div></div>
          </div>
        </div>
      </section>

      <ContactSection/>
    </main>
    <Footer/>
  </>;
}
