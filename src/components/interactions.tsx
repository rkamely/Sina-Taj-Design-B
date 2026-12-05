"use client";
import {useEffect, useRef, useState, type MouseEvent} from "react";
import {AnimatePresence, motion, useReducedMotion} from "framer-motion";
import {ChevronLeft, ChevronRight, Heart, Menu, X} from "lucide-react";
import {formatNumber, navigation, properties, testimonials} from "../data/editorial";
import {useGalleryMotion} from "./editorial-motion";
import {PropertySearch, usePropertySearch} from "./property-search";
import {Photo, Wordmark} from "./visuals";

export function Header() {
  const [scrolled,setScrolled] = useState(false);
  const [open,setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll",update,{passive:true});
    return () => {
      window.removeEventListener("scroll",update);
      if(timer.current) clearTimeout(timer.current);
    };
  },[]);

  useEffect(() => { if(open) closeButton.current?.focus(); }, [open]);

  function close(event?: MouseEvent<HTMLAnchorElement>) {
    const hash = event?.currentTarget.hash;
    event?.preventDefault();
    setOpen(false);
    if(timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      dialog.current?.close();
      if(hash) {
        window.location.hash = hash;
        const target = document.getElementById(hash.slice(1));
        target?.setAttribute("tabindex","-1");
        target?.focus({preventScroll:true});
      }
    },reduce ? 0 : 240);
  }

  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className={scrolled ? "header scrolled" : "header"}>
      <Wordmark />
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.slice(0,-1).map(([label,href]) => <a key={label} href={href}>{label}</a>)}
      </nav>
      <div className="header-actions">
        <a className="header-contact" href="#contact">Contact</a>
        <button className="icon-btn menu-toggle" type="button" aria-label="Open menu" aria-expanded={open} aria-haspopup="dialog" onClick={() => {dialog.current?.showModal();setOpen(true);}}><Menu size={21}/></button>
      </div>
    </header>
    <dialog ref={dialog} className="menu-dialog" aria-label="Site menu" onCancel={(event)=>{event.preventDefault();close();}} data-lenis-prevent>
      <AnimatePresence>
        {open && <motion.div className="menu-panel" initial={{opacity:0,y:reduce?0:-14}} animate={{opacity:1,y:0}} exit={{opacity:0,y:reduce?0:-12}} transition={{duration:reduce?0:0.23}}>
          <div className="menu-top"><span className="eyebrow">Alder &amp; Vale</span><button ref={closeButton} className="icon-btn" type="button" aria-label="Close menu" onClick={()=>close()}><X/></button></div>
          <nav aria-label="All sections">{navigation.map(([label,href])=><a key={label} href={href} onClick={close}>{label}</a>)}</nav>
        </motion.div>}
      </AnimatePresence>
    </dialog>
  </>;
}

export function PropertyGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected,setSelected] = useState(properties[0]);

  const search = usePropertySearch();
  useGalleryMotion(search.results.length);
  return <>
    <PropertySearch search={search}/>
    <div className="gallery-stage" data-gallery-count={search.results.length}>
    <div className="property-grid" tabIndex={0} aria-label="Property listings">
      {search.results.map((property) => <article className="property" key={property.name}>
        <button className="icon-btn favorite" type="button" aria-label={`Save ${property.name}`} aria-pressed={search.saved.includes(property.name)} onClick={()=>search.toggle(property.name)}><Heart size={20} fill={search.saved.includes(property.name) ? "currentColor" : "none"}/></button>
        <button type="button" className="property-link" aria-haspopup="dialog" onClick={() => {setSelected(property);dialog.current?.showModal();}}>
          <div className="property-image"><Photo image={property.image} alt={property.alt} sizes="(max-width: 700px) 94vw, 56vw" /></div>
          <div className="property-caption"><div><p className="eyebrow">{property.place} · {property.type}</p><h3>{property.name}</h3></div><p className="price">${formatNumber.format(property.price)} CAD{property.kind === "Rent" ? "/mo" : ""}</p></div>
          <p className="property-specs"><span className="property-measurements">{property.beds} beds · {property.baths} baths · {formatNumber.format(property.area)} sq. ft.</span><span className="property-details">View residence</span></p>
        </button>
      </article>)}
    </div>
    {search.results.length > 1 && <div className="gallery-progress" aria-hidden="true"><span/></div>}
    </div>
    {search.results.length === 0 && <p className="empty">No homes match these filters. Try another location, property type or budget.</p>}
    <dialog ref={dialog} className="property-dialog" aria-labelledby="property-name" data-lenis-prevent>
      <div className="dialog-image"><Photo image={selected.image} alt={selected.alt} sizes="(max-width: 680px) 94vw, 660px" /></div>
      <button type="button" className="icon-btn dialog-close" aria-label="Close property details" onClick={()=>dialog.current?.close()}><X/></button>
      <div className="dialog-copy">
        <p className="eyebrow">{selected.place} · Example listing</p>
        <h3 id="property-name">{selected.name}</h3>
        <p className="price">${formatNumber.format(selected.price)} CAD{selected.kind === "Rent" ? "/mo" : ""} · {selected.beds} beds · {selected.baths} baths · {formatNumber.format(selected.area)} sq. ft.</p>
        <p>{selected.description}</p>
        <a className="button solid" href="#contact" onClick={()=>dialog.current?.close()}>Discuss this residence</a>
      </div>
    </dialog>
  </>;
}

export function Testimonials() {
  const [index,setIndex] = useState(0);
  const reduce = useReducedMotion();
  const entry = testimonials[index];
  function move(step:number) {
    setIndex(value => (value + step + testimonials.length) % testimonials.length);
  }
  return <section className="testimonials wrap" aria-labelledby="voices">
    <p id="voices" className="eyebrow">Client perspectives · Illustrative</p>
    <div className="quote" aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.figure key={index} initial={{opacity:0,y:reduce?0:7}} animate={{opacity:1,y:0}} exit={{opacity:0,y:reduce?0:-7}} transition={{duration:reduce?0:0.22}}>
          <blockquote>“{entry.quote}”</blockquote><figcaption>{entry.attribution}</figcaption>
        </motion.figure>
      </AnimatePresence>
    </div>
    <div className="carousel-controls"><button type="button" className="icon-btn" onClick={()=>move(-1)} aria-label="Previous perspective"><ChevronLeft size={18}/></button><span>{index+1} / {testimonials.length}</span><button type="button" className="icon-btn" onClick={()=>move(1)} aria-label="Next perspective"><ChevronRight size={18}/></button></div>
  </section>;
}
