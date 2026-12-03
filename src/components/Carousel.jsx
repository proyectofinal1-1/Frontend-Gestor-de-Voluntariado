import {useState} from 'react';
import {ChevronLeft,ChevronRight} from 'lucide-react';
const photos=[2,4,5,6];
export default function Carousel(){const [index,setIndex]=useState(0);return <section className="photo-carousel" aria-label="Galería de voluntariado"><div className="carousel-inner"><button aria-label="Imagen anterior" onClick={()=>setIndex(i=>(i+photos.length-1)%photos.length)}><ChevronLeft/></button><img src={`/images/voluntariado-${photos[index]}.webp`} alt={`Escena ilustrativa de voluntariado ${index+1}`}/><button aria-label="Imagen siguiente" onClick={()=>setIndex(i=>(i+1)%photos.length)}><ChevronRight/></button></div><div className="dots">{photos.map((p,i)=><button key={p} aria-label={`Imagen ${i+1}`} aria-pressed={i===index} onClick={()=>setIndex(i)} />)}</div></section>}
