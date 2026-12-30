"use client";

import { useState } from "react";
import {
  ArrowDownRight, ArrowRight, AudioLines, Camera, Check, ChevronDown,
  Clapperboard, Menu, Monitor, Printer, RadioTower, Sparkles, X,
  Zap, Instagram, Facebook, Linkedin, Mail, Phone, MapPin
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Equipment Rental",
    description: "Professional-grade audio, visual and production equipment to power your next project.",
    icon: AudioLines,
    tags: ["Audio & visual", "Production gear"],
  },
  {
    number: "02",
    title: "Sound Engineering",
    description: "Clear, balanced sound and expert equipment operation for live and recorded experiences.",
    icon: RadioTower,
    tags: ["Live sound", "Technical support"],
  },
  {
    number: "03",
    title: "Printing Services",
    description: "Quality printing solutions that bring your documents, ideas and brand materials to life.",
    icon: Printer,
    tags: ["Business print", "Creative print"],
  },
  {
    number: "04",
    title: "Event Production",
    description: "Technical planning and production support that helps events run smoothly from start to finish.",
    icon: Sparkles,
    tags: ["Event support", "Production"],
  },
  {
    number: "05",
    title: "Video & Livestreaming",
    description: "Capture, produce and stream important moments to audiences wherever they are.",
    icon: Camera,
    tags: ["Video production", "Live streaming"],
  },
  {
    number: "06",
    title: "IT & Technology",
    description: "Practical technology services that help people and businesses work smarter.",
    icon: Monitor,
    tags: ["IT solutions", "Tech support"],
  },
];

function whatsappLink(message = "Hello Aysky Technologies, I would like to make an enquiry.") {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2348161811407";
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const links = [["Home", "#home"], ["About", "#about"], ["Services", "#services"], ["Equipment", "#equipment"], ["Contact", "#contact"]];
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <a href="#home" className="brand" aria-label="Aysky Technologies home">
          <span className="brand-mark"><img src="/aysky-monogram.svg" alt="" width="27" height="27" /></span>
          <span className="brand-copy">AYSKY<span>TECHNOLOGIES</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <a className="nav-cta" href="#contact">Let&apos;s talk <ArrowRight size={16} /></a>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && <nav className="mobile-nav">
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a href="#contact" className="mobile-nav-cta" onClick={() => setOpen(false)}>Start a conversation <ArrowRight size={16}/></a>
      </nav>}
    </header>
  );
}

export function Services() {
  return <div className="service-grid">
    {services.map((service) => {
      const Icon = service.icon;
      return <article className="service-card" key={service.number}>
        <div className="service-top"><span>{service.number}</span><span className="service-icon"><Icon size={23}/></span></div>
        <h3>{service.title}</h3>
        <p>{service.description}</p>
        <div className="tag-row">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        <a className="card-link" href="#contact" aria-label={`Enquire about ${service.title}`}>Explore service <ArrowDownRight size={17}/></a>
      </article>;
    })}
  </div>;
}


const equipmentItems = [
  { name: "Projector", image: "/equipment/projector.jpeg", price: "₦10,000", unit: "per day", note: "Projection equipment" },
  { name: "Audio Mixer", image: "/equipment/mixer.jpeg", price: "₦6,000", unit: "per day", note: "Sound mixing console" },
  { name: "Outdoor Screen", image: "/equipment/outdoor-screen.jpeg", price: null, unit: null, note: "Outdoor viewing setup" },
  { name: "Speaker", image: "/equipment/speaker.jpeg", price: "₦10,000", unit: "per day", note: "Professional sound" },
  { name: "Full Light Stage Setup", image: "/equipment/full-light-stage.jpeg", price: null, unit: null, note: "Stage lighting setup" },
  { name: "Projector Screen", image: "/equipment/projector-screen.jpeg", price: "₦8,000", unit: "per day", note: "Projection screen set" },
  { name: "Slave Engine", image: "/equipment/slave-engine.jpeg", price: "₦8,000", unit: "per day", note: "Power amplifier" },
];

export function EquipmentRental() {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2348161811407";
  return <section className="equipment-section" id="equipment">
    <div className="container">
      <div className="section-heading equipment-heading">
        <div>
          <div className="section-index"><span>03</span><span className="index-line"/> RENTAL INVENTORY</div>
          <h2>Get the right gear<br/><span>for your next production.</span></h2>
        </div>
        <p>Browse selected equipment available for daily rental. Contact our team to confirm availability and discuss your requirements.</p>
      </div>
      <div className="equipment-grid">
        {equipmentItems.map((item, i) => {
          const message = `Hello Aysky Technologies, I would like to enquire about renting ${item.name}${item.price ? ` at ${item.price} ${item.unit}` : ""}. Please share availability and details.`;
          const href = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
          return <article className="equipment-card" key={item.name}>
            <div className="equipment-image"><img src={item.image} alt={item.name} loading="lazy"/><span className="equipment-number">0{i+1}</span></div>
            <div className="equipment-info">
              <span className="equipment-note">{item.note}</span>
              <h3>{item.name}</h3>
              <div className="equipment-price">
                {item.price ? <><strong>{item.price}</strong><span>/{item.unit}</span></> : <strong className="quote-price">Request a quote</strong>}
              </div>
              <a href={href} target="_blank" rel="noreferrer" className="equipment-link">Enquire on WhatsApp <ArrowRight size={15}/></a>
            </div>
          </article>;
        })}
      </div>
      <div className="equipment-request">
        <div>
          <h3>Looking for something else?</h3>
          <p>Other equipment is also available on request. Tell us what you need and we’ll help you check availability.</p>
        </div>
        <a href={`https://wa.me/${number}?text=${encodeURIComponent("Hello Aysky Technologies, I would like to enquire about other equipment available on request.")}`} target="_blank" rel="noreferrer">Ask about other equipment <ArrowRight size={16}/></a>
      </div>
    </div>
  </section>;
}

export function ContactSection() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [service, setService] = useState("Equipment Rental");
  const [message, setMessage] = useState("");
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const text = `Hello Aysky Technologies, my name is ${name}. I am enquiring about ${service}. ${message}`;
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
    setSent(true);
  }
  return <section className="contact-section" id="contact">
    <div className="contact-glow"/>
    <div className="contact-copy">
      <span className="eyebrow light"><span/> LET&apos;S CREATE SOMETHING GREAT</span>
      <h2>Have a project<br/>in <em>mind?</em></h2>
      <p>Tell us what you&apos;re working on. We&apos;ll help you find the right people, tools and technical support to bring it to life.</p>
      <a className="contact-direct" href={whatsappLink()} target="_blank" rel="noreferrer">Chat with us on WhatsApp <ArrowUpRightIcon/></a>
    </div>
    <form className="contact-form" onSubmit={submit}>
      <div className="form-heading"><span>01 / START HERE</span><h3>Send an enquiry</h3></div>
      <label>Your name<input required value={name} onChange={e=>setName(e.target.value)} placeholder="Enter your name"/></label>
      <label>What do you need?
        <select value={service} onChange={e=>setService(e.target.value)}>
          {["Equipment Rental","Sound Engineering","Printing Services","Event Production","Video Production & Livestreaming","IT & Technology"].map(x=><option key={x}>{x}</option>)}
        </select>
      </label>
      <label>Tell us about your project<textarea required value={message} onChange={e=>setMessage(e.target.value)} placeholder="A few details about what you have in mind..." rows={3}/></label>
      <button className="submit-btn" type="submit">Send via WhatsApp <ArrowRight size={17}/></button>
      {sent && <p className="form-note"><Check size={15}/> WhatsApp should open with your enquiry ready to send.</p>}
      <p className="form-small">Your details are used only to respond to your enquiry.</p>
    </form>
  </section>;
}

function ArrowUpRightIcon() { return <ArrowRight size={16}/>; }

export function Footer() {
  return <footer className="footer">
    <div className="container footer-main">
      <div className="footer-brand">
        <a href="#home" className="brand"><span className="brand-mark"><img src="/aysky-monogram.svg" alt="" width="27" height="27" /></span><span className="brand-copy">AYSKY<span>TECHNOLOGIES</span></span></a>
        <p>Technology, production and creative solutions — brought together to make your ideas happen.</p>
      </div>
      <div className="footer-col"><span className="footer-label">EXPLORE</span><a href="#about">About us</a><a href="#services">Our services</a><a href="#contact">Get in touch</a></div>
      <div className="footer-col"><span className="footer-label">CONNECT</span><a href={whatsappLink()} target="_blank" rel="noreferrer">WhatsApp</a><a href="mailto:ayomideenochojo1@gmail.com">Email us</a><a href="#contact">Project enquiries</a></div>
      <div className="footer-col footer-location"><span className="footer-label">BUILT AROUND YOUR NEEDS</span><p><MapPin size={16}/> Serving individuals, creators and businesses.</p><p><Mail size={16}/> ayomideenochojo1@gmail.com</p></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} Aysky Technologies. All rights reserved.</span><a href="#home">Back to top ↑</a></div>
  </footer>;
}
