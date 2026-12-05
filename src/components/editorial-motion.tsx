"use client";
import {useEffect} from "react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export function Scrolling() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({anchors:{offset:-76}, smoothWheel:true, lerp:0.15});
      const tick = (time:number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);

      const enter = gsap.timeline({defaults:{ease:"power3.out"}});
      enter.from(".hero-image", {clipPath:"inset(2.5% 0% 0% 0%)",duration:0.82},0);
      enter.from(".hero-label", {y:7,opacity:0.35,duration:0.42,clearProps:"transform,opacity"},0.04);
      enter.from(".hero h1 span", {y:13,opacity:0.32,duration:0.63,stagger:0.07,clearProps:"transform,opacity"},0.10);
      enter.from(".hero-summary, .hero .actions", {y:9,opacity:0.48,duration:0.48,stagger:0.06,clearProps:"transform,opacity"},0.23);

      gsap.from(".search-panel",{y:28,opacity:.35,clearProps:"transform,opacity",scrollTrigger:{trigger:".search-panel",start:"top 94%",once:true}});
      gsap.to(".hero-base a span",{y:4,duration:1.5,repeat:-1,yoyo:true,ease:"sine.inOut"});
      gsap.utils.toArray<HTMLElement>(".place").forEach((place,i)=>{
        gsap.from(place,{clipPath:"inset(0 0 15% 0)",y:14,delay:i*.07,duration:.72,scrollTrigger:{trigger:place,start:"top 90%",once:true}});
      });
      const counters = gsap.utils.toArray<HTMLElement>("[data-count]");
      const counterTimeline = gsap.timeline({scrollTrigger:{trigger:".stats",start:"top 85%",once:true}});
      counters.forEach((element,i)=>{
        const value = {number:0};
        counterTimeline.to(value,{number:Number(element.dataset.count),duration:1.1,ease:"power2.out",onUpdate:()=>{
          element.textContent = Math.round(value.number).toLocaleString("en-CA");
        }},i*.14);
      });
      gsap.from(".process ol",{ "--line-progress":0, ease:"none", scrollTrigger:{trigger:".process ol",start:"top 80%",end:"bottom 55%",scrub:true}});
      gsap.utils.toArray<HTMLElement>(".process-step").forEach(step=>{
        ScrollTrigger.create({trigger:step,start:"top 73%",toggleClass:{targets:step,className:"active"},once:true});
      });
      const parallax = gsap.matchMedia();
      parallax.add("(min-width: 701px)", () => {
        gsap.to(".hero-image img",{yPercent:5,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}});
        gsap.from(".statement > img",{clipPath:"inset(18% 9% 12%)",scale:1.12,ease:"none",scrollTrigger:{trigger:".statement",start:"top bottom",end:"center center",scrub:true}});
        gsap.from(".statement h2",{y:48,ease:"none",scrollTrigger:{trigger:".statement",start:"top 75%",end:"center center",scrub:true}});
        gsap.fromTo(".editorial-image img",{scale:1.1},{scale:1,yPercent:4,ease:"none",scrollTrigger:{trigger:".editorial",start:"top bottom",end:"bottom top",scrub:true}});
        gsap.from(".contact",{backgroundPosition:"center 35%",ease:"none",scrollTrigger:{trigger:".contact",start:"top bottom",end:"bottom bottom",scrub:true}});
      });

      parallax.add("(min-width: 1050px)",()=>{
        gsap.from(".intro-copy h2",{y:32,opacity:.48,ease:"none",scrollTrigger:{trigger:".introduction",start:"top top+=86",end:"+=220",pin:true,scrub:true}});
        gsap.from(".intro-image img",{scale:1.15,ease:"none",scrollTrigger:{trigger:".introduction",start:"top 85%",end:"bottom 45%",scrub:true}});
      });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        if(element.getBoundingClientRect().top < window.innerHeight * 0.94) return;
        gsap.from(element, {y:12,opacity:0.68,duration:0.58,ease:"power2.out",clearProps:"transform,opacity",scrollTrigger:{trigger:element,start:"top 96%",once:true}});
      });
      gsap.utils.toArray<HTMLElement>(".section-rule").forEach((element) => gsap.from(element,{scaleX:0.65,transformOrigin:"left",duration:0.72,ease:"power2.out",scrollTrigger:{trigger:element,start:"top 96%",once:true}}));
      return () => { parallax.revert(); gsap.ticker.remove(tick); lenis.destroy(); };
    });
    return () => media.revert();
  }, []);
  return null;
}

export function useGalleryMotion(count:number) {
  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    if (count > 2) media.add("(min-width: 1050px) and (prefers-reduced-motion: no-preference)",()=>{
      const gallery = document.querySelector<HTMLElement>(".property-grid");
      if (!gallery) return;
      const distance = ()=>Math.max(0,gallery.scrollWidth-gallery.clientWidth);
      if (!distance()) return;
      const timeline = gsap.timeline({scrollTrigger:{
        trigger:".gallery-stage",start:"top top+=105",end:()=>`+=${distance()}`,pin:true,scrub:.45,invalidateOnRefresh:true,
      }});
      timeline.to(gallery,{scrollLeft:distance,ease:"none"},0)
        .fromTo(".gallery-progress span",{scaleX:0},{scaleX:1,ease:"none"},0);
    });
    ScrollTrigger.refresh();
    return ()=>media.revert();
  },[count]);
}
