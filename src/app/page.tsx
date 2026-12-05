import {Header, PropertyGallery, Testimonials} from "../components/interactions";
import {HeroPhoto, Photo, SectionHeading, Wordmark} from "../components/visuals";
import {InquiryButton} from "../components/inquiry";
import {Scrolling} from "../components/editorial-motion";
import {navigation, neighbourhoods, services} from "../data/editorial";

function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <div className="hero-image"><HeroPhoto/></div>
    <div className="hero-shade" />
    <div className="hero-copy wrap">
      <p className="eyebrow hero-label">Canadian luxury real estate</p>
      <h1 id="hero-title"><span>A better place</span>{" "}<span>to <em>belong.</em></span></h1>
      <p className="hero-summary">Find exceptional Canadian homes, from Toronto’s ravines to the Pacific coast.</p>
      <div className="actions"><a className="button light" href="#properties">Find a home</a><a className="button outline" href="#about">Meet Alder &amp; Vale</a></div>
    </div>
    <div className="hero-base wrap"><a href="#about"><span />Scroll to explore</a><p>Ontario &nbsp; / &nbsp; British Columbia</p></div>
  </section>;
}

function Introduction() {
  return <section className="introduction wrap" id="about">
    <div className="intro-copy">
      <SectionHeading label="The Alder & Vale approach">A home should feel <em>entirely your own.</em></SectionHeading>
      <p data-reveal>We represent distinctive Canadian homes and the people drawn to them. We pay attention to how a house sits on its land, how light moves through its rooms and what it feels like to live there.</p>
      <a className="text-link" href="#services">How we work</a>
    </div>
    <figure data-reveal><div className="intro-image"><Photo image="photo-1600210492486-724fe5c67fb0" alt="A quiet living room with layered natural materials" sizes="(max-width: 700px) 94vw, 42vw" /></div><figcaption>Materials, light and the way we live.</figcaption></figure>
  </section>;
}

function Featured() {
  return <section className="featured surface" id="properties"><div className="wrap">
    <div className="section-rule" />
    <div className="section-lead"><SectionHeading label="The collection">Featured <em>properties.</em></SectionHeading><p>Explore sample homes for sale and rent across Ontario and British Columbia.</p></div>
    <div id="collection"><PropertyGallery /></div>
  </div></section>;
}

function Services() {
  return <section className="services wrap" id="services">
    <SectionHeading label="Buying, selling and leasing">Expertise with a <em>personal touch.</em></SectionHeading>
    <div className="stats" aria-label="Illustrative agency figures">{[[15,"Years of experience"],[1200,"Properties sold"],[98,"Client satisfaction"]].map(([value,label],i)=><div key={label}><strong data-count={value}>{value}</strong><strong>{i === 2 ? "%" : "+"}</strong><p>{label}</p></div>)}</div>
    <div className="service-grid">{services.map((service)=><article key={service.id} id={service.id} data-reveal><div className="section-rule"/><h3>{service.title}</h3><p>{service.text}</p></article>)}</div>
  </section>;
}

function Neighbourhoods() {
  return <section className="neighbourhoods surface" id="neighbourhoods"><div className="wrap">
    <div className="section-lead"><SectionHeading label="Neighbourhoods">Places with <em>character.</em></SectionHeading><p>From established lakeside streets to the forests of the North Shore.</p></div>
    <div className="place-grid">{neighbourhoods.map((place)=><a className="place" href="#properties" data-city={place.name} key={place.name}><Photo image={place.image} alt={place.alt} sizes="(max-width: 700px) 92vw, (max-width: 1000px) 45vw, 24vw"/><div className="place-caption"><p className="eyebrow">{place.province}</p><h3>{place.name}</h3></div></a>)}</div>
  </div></section>;
}

function Statement() {
  return <section className="statement">
    <Photo image="photo-1613490493576-7fde63acd811" alt="Contemporary villa with broad terraces overlooking a pool" sizes="100vw"/>
    <div className="statement-shade"/>
    <div className="wrap statement-copy"><SectionHeading label="The homes we look for">Great homes change <em>how we live.</em></SectionHeading><a className="button light" href="#properties">Explore the Collection</a></div>
  </section>;
}

function Process() {
  const steps = [
    ["Tell us what matters", "We’ll talk about the places, spaces and daily rituals you want your next home to support."],
    ["See what fits", "Compare a considered shortlist, explore the neighbourhood and visit the homes that stand out."],
    ["Make your move", "We’ll guide you through the offer, due diligence and the details of closing."],
  ];
  return <section className="process wrap" id="process">
    <SectionHeading label="How it works">From first look <em>to front door.</em></SectionHeading>
    <ol>{steps.map(([title,text],i)=><li className="process-step" key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol>
  </section>;
}

function Editorial() {
  return <section className="editorial">
    <div className="editorial-image"><Photo image="photo-1600566753086-00f18fb6b3ea" alt="Timber-lined living space at the Forest Pavilion" sizes="100vw"/></div>
    <div className="editorial-card">
      <SectionHeading label="The North Shore collection">The Forest <em>Pavilion.</em></SectionHeading>
      <p>Set against the wooded slopes of North Vancouver, this residence pairs warm materials with quiet, expansive rooms.</p>
      <a className="button solid" href="#properties" data-city="North Vancouver">Browse North Vancouver</a>
    </div>
  </section>;
}

function Contact() {
  return <section id="contact" className="contact"><div className="wrap">
    <SectionHeading label="Contact Alder & Vale">Your Next Chapter <em>Begins Here.</em></SectionHeading>
    <p>Tell us what you’re looking for, where you’d like to live or what you’re thinking of selling.</p>
    <div className="actions"><InquiryButton/><a className="button outline" href="#properties">Explore Properties</a></div>
    <p className="demo-note">Concept prototype · Inquiries can be previewed here</p>
  </div></section>;
}

function Footer() {
  return <footer className="footer"><div className="wrap">
    <div className="section-rule" />
    <div className="footer-main" data-reveal><Wordmark /><nav aria-label="Footer navigation">{navigation.filter(([label])=>["Properties","Neighbourhoods","About","Contact"].includes(label)).map(([label,href])=><a href={href} key={label}>{label}</a>)}</nav><a href="mailto:hello@alderandvale.example">hello@alderandvale.example</a></div>
    <div className="footer-base"><span>© 2026 Alder &amp; Vale · Concept B</span><a href="#top">Back to top</a></div>
  </div></footer>;
}

export default function Home() {
  return <div id="top"><Header/><main id="main"><Hero/><Featured/><Introduction/><Statement/><Neighbourhoods/><Services/><Process/><Editorial/><Testimonials/><Contact/></main><Footer/><Scrolling/></div>;
}
