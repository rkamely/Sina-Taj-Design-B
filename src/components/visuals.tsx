import Image, {getImageProps} from "next/image";

export function Wordmark() {
  return <a className="wordmark" href="#top" aria-label="Sina Tajbaksh, Alder and Vale home">
    <Image className="brand-mark" src="/sina-tajbaksh-mark.png" alt="" width={38} height={38} unoptimized />
    <span>ALDER <i>&amp;</i> VALE</span><small>SINA TAJBAKSH</small>
  </a>;
}

export function Photo({image, alt, sizes}: {image:string; alt:string; sizes:string}) {
  return <Image src={image} alt={alt} fill sizes={sizes} />;
}

export function HeroPhoto() {
  const {props} = getImageProps({
    src:"photo-1600566753190-17f0baa2a6c3",
    alt:"Contemporary home with broad windows and a stone terrace",
    fill:true,
    sizes:"100vw",
    loading:"eager",
    fetchPriority:"high",
  });
  // The hero uses the full architectural frame at each breakpoint.
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...props} alt={props.alt}/>;
}

export function SectionHeading({label, children}: {label:string; children:React.ReactNode}) {
  return <div data-reveal><p className="eyebrow">{label}</p><h2>{children}</h2></div>;
}
