/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowDownRight, Heart, Star, Sparkles, Send, X, Menu, Instagram } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const IMAGES = [
  "https://i.ibb.co/zht1WkSL/Screenshot-20260425-234452-Instagram.jpg",
  "https://i.ibb.co/jvs26yC3/Screenshot-20260425-234217-Instagram.jpg",
  "https://i.ibb.co/HDK2Xq2j/Screenshot-20260425-234243-Instagram.jpg",
  "https://i.ibb.co/q3Ypgzs5/Screenshot-20260425-234518-Instagram.jpg",
  "https://i.ibb.co/v471jgNz/Screenshot-20260425-234203-Instagram.jpg",
  "https://i.ibb.co/LzSK8C2j/Chat-GPT-Image-Apr-26-2026-12-02-27-AM.png"
];

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuOverlayRef = useRef<HTMLDivElement>(null);
  const menuLinksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
      gsap.to(menuOverlayRef.current, { y: '0%', duration: 0.8, ease: 'power4.inOut' });
      gsap.fromTo(gsap.utils.toArray(menuLinksRef.current?.children || []), 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, delay: 0.4, ease: 'back.out(1.5)' }
      );
    } else {
      document.body.style.overflow = '';
      gsap.to(menuOverlayRef.current, { y: '-100%', duration: 0.6, ease: 'power3.in' });
    }
  }, [isMenuOpen]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Integrate lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  useGSAP(() => {
    // Hero animations
    gsap.from('.hero-title-word', {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.1,
      ease: 'back.out(1.5)',
      delay: 0.2
    });

    gsap.from('.hero-subtitle', {
      opacity: 0,
      scale: 0.8,
      rotation: -10,
      duration: 1,
      delay: 0.8,
      ease: 'elastic.out(1, 0.5)'
    });

    gsap.from('.hero-image', {
      scale: 0,
      rotation: 15,
      opacity: 0,
      duration: 1.2,
      delay: 0.5,
      ease: 'power3.out'
    });

    // Parallax floating elements
    gsap.utils.toArray('.floating').forEach((el: any) => {
      gsap.to(el, {
        y: () => -100 * Math.random(),
        rotation: () => 20 * (Math.random() > 0.5 ? 1 : -1),
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        }
      });
    });

    // Scrapbook elements entrance
    const scrapbookItems = gsap.utils.toArray('.scrapbook-item');
    scrapbookItems.forEach((item: any, i) => {
      const imgWrapper = item.querySelector('.image-wrapper');
      const textContent = item.querySelector('.text-content');
      const innerImg = item.querySelector('.inner-img');
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: item,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      });
      
      tl.from(imgWrapper, {
        y: 150,
        rotation: (i % 2 === 0 ? -15 : 15),
        opacity: 0,
        duration: 1.2,
        ease: 'back.out(1.2)'
      })
      .from(textContent, {
        x: i % 2 === 0 ? 50 : -50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      }, "-=0.8");

      // Parallax effect on inner image
      gsap.to(innerImg, {
        y: -40,
        scale: 1.1,
        ease: 'none',
        scrollTrigger: {
          trigger: item,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    });

    // Marquee
    gsap.to('.marquee-inner', {
      xPercent: -50,
      ease: 'none',
      duration: 10,
      repeat: -1
    });

  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="min-h-screen bg-[#fff0f5] text-[#2d1b2e] selection:bg-[#ff69b4] selection:text-white font-sans overflow-hidden">
      
      {/* Navigation */}
      <nav className="fixed w-full p-6 flex justify-between items-center z-50 mix-blend-difference text-[#fff0f5]">
        <div className="font-hand text-3xl flex items-center gap-2">
          <Send className="w-6 h-6 -rotate-12" />
          Aadipti
        </div>
        <div className="hidden md:flex gap-8 font-hand text-xl tracking-wider items-center">
          <a href="#work" className="hover:text-[#ff69b4] transition-colors">Work</a>
          <a href="#about" className="hover:text-[#ff69b4] transition-colors">About</a>
          <a href="https://www.instagram.com/aadipti.uprety_/?hl=en" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff69b4] transition-colors flex items-center gap-2">
            <Instagram className="w-5 h-5"/> Insta
          </a>
        </div>
        <button 
          className="md:hidden p-2 z-[60] relative transition-transform hover:scale-110" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="w-8 h-8"/> : <Menu className="w-8 h-8"/>}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        ref={menuOverlayRef}
        className="fixed inset-0 bg-[#2d1b2e] z-[45] flex flex-col justify-center items-center -translate-y-full"
      >
         <div className="absolute top-0 right-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cGF0aCBkPSJNNTAgMEM2NS41IDMxIDgxIDg0IDQ3IDEwMEMxMiA4NCAyNyAzMSA1MCAweiIgZmlsbD0iIzhhMmJlMiIvPjwvc3ZnPg==')] bg-cover bg-no-repeat bg-center opacity-10 animate-spin-slow"></div>
         <div ref={menuLinksRef} className="flex flex-col gap-12 items-center text-center font-hand text-5xl text-[#fff0f5] z-10 w-full px-6">
            <a href="#work" onClick={() => setIsMenuOpen(false)} className="hover:text-[#ff69b4] hover:scale-110 transition-transform block w-full py-4 border-b border-[#ff69b4]/20">Work</a>
            <a href="#about" onClick={() => setIsMenuOpen(false)} className="hover:text-[#ff69b4] hover:scale-110 transition-transform block w-full py-4 border-b border-[#ff69b4]/20">About</a>
            <a href="https://www.instagram.com/aadipti.uprety_/?hl=en" target="_blank" rel="noopener noreferrer" onClick={() => setIsMenuOpen(false)} className="hover:text-[#ff69b4] hover:scale-110 transition-transform flex items-center justify-center gap-4 py-4 w-full">
              <Instagram className="w-10 h-10"/> Instagram
            </a>
         </div>
         <div className="absolute bottom-10 font-sans text-[#ff69b4] text-sm uppercase tracking-widest text-center">
            Welcome to <br/>My World
         </div>
      </div>

      {/* Decorative floating bits */}
      <VectorDecoration className="floating absolute top-32 left-10 text-[#ff69b4] w-12 h-12 opacity-50 -rotate-12" icon={<Sparkles />} />
      <VectorDecoration className="floating absolute top-60 right-20 text-[#8a2be2] w-16 h-16 opacity-30 rotate-45" icon={<Star />} />
      <VectorDecoration className="floating absolute top-[40vh] left-[20vw] text-[#ff1493] w-10 h-10 opacity-40 rotate-12" icon={<Heart />} />

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col justify-center items-center pt-20 px-4 md:px-12">
        <div className="max-w-6xl w-full mx-auto grid md:grid-cols-2 gap-12 items-center">
          
          <div className="relative z-10 flex flex-col items-center md:items-start text-center md:text-left">
            <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-black leading-[0.8] tracking-tighter uppercase mb-6 flex flex-col">
              <div className="overflow-hidden"><span className="hero-title-word inline-block text-[#8a2be2]">Aadipti's</span></div>
              <div className="overflow-hidden pl-0 md:pl-12"><span className="hero-title-word inline-block italic font-serif opacity-80 decoration-[#ff69b4] underline decoration-4 underline-offset-8">World</span></div>
            </h1>
            <p className="hero-subtitle font-script text-3xl md:text-5xl text-[#ff69b4] mt-4 ml-0 md:ml-24 -rotate-3">
              Creativity, Chaos, & Cool Vibes!
            </p>
            <div className="mt-12 opacity-0 animate-[fadeIn_1s_ease-out_1.5s_forwards]">
              <ArrowDownRight className="w-16 h-16 text-[#8a2be2] animate-bounce" />
            </div>
          </div>

          <div className="relative flex justify-center items-center mt-12 md:mt-0">
            {/* The primary hero image as a torn paper / polaroid */}
            <div className="hero-image relative w-64 h-80 md:w-80 md:h-[28rem] bg-white p-4 shadow-2xl rotate-3 border border-pink-100 z-20">
              <div className="w-full h-full overflow-hidden bg-gray-200">
                <img src={IMAGES[0]} alt="Aadipti" className="w-full h-full object-cover grayscale-[20%] sepia-[10%] contrast-125" crossOrigin="anonymous" />
              </div>
              <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 font-hand text-3xl text-gray-700 whitespace-nowrap">
                Main Character Energy
              </div>
              {/* Tape */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-24 h-8 bg-zinc-300 opacity-60 rotate-[-4deg]"></div>
            </div>

            {/* Background blob */}
            <div className="hero-image absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-tr from-[#ff69b4] to-[#8a2be2] rounded-full mix-blend-multiply filter blur-3xl opacity-40 z-0"></div>
          </div>
        </div>
      </section>

      {/* Marquee Banner */}
      <div className="w-full bg-[#8a2be2] text-white py-4 overflow-hidden border-y-4 border-[#2d1b2e] rotate-[-2deg] my-20 transform origin-center scale-110">
        <div className="marquee-inner flex whitespace-nowrap font-sans font-black text-4xl uppercase tracking-widest">
          <span className="mx-4">SUPER COOL • ARTISTIC • AUTHENTIC • BOLD VIBES •</span>
          <span className="mx-4">SUPER COOL • ARTISTIC • AUTHENTIC • BOLD VIBES •</span>
          <span className="mx-4">SUPER COOL • ARTISTIC • AUTHENTIC • BOLD VIBES •</span>
          <span className="mx-4">SUPER COOL • ARTISTIC • AUTHENTIC • BOLD VIBES •</span>
        </div>
      </div>

      {/* Gallery / Postcards Section */}
      <section id="work" className="py-24 px-4 md:px-12 relative w-full overflow-hidden">
        <h2 className="text-center font-hand text-5xl md:text-7xl mb-32 text-[#8a2be2]">
          A Glimpse into the Chaos~
        </h2>
        
        <div className="max-w-6xl mx-auto flex flex-col gap-32 md:gap-48 pb-32">
          {IMAGES.slice(1).map((src, i) => (
            <div key={i} className={`scrapbook-item relative w-full flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 md:gap-24`}>
                
               <div className="w-full md:w-1/2 relative">
                 {/* Tape Piece */}
                 <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-32 h-10 bg-[rgba(255,255,255,0.8)] backdrop-blur-md shadow-md rotate-[3deg] z-20 mix-blend-luminosity border border-white/20"
                      style={{ transform: `rotate(${i % 2 === 0 ? '3deg' : '-4deg'}) translateX(-50%)` }}></div>
                 
                 <div className="image-wrapper bg-[#fff] p-4 md:p-6 pb-20 md:pb-24 shadow-2xl border border-gray-200"
                      style={{ transform: `rotate(${i % 2 === 0 ? '-2deg' : '3deg'})` }}>
                   <div className="w-full aspect-[4/5] md:aspect-square overflow-hidden bg-gray-100 relative">
                      <img src={src} alt="Gallery item" className="inner-img w-full h-[120%] object-cover absolute top-0 left-0" crossOrigin="anonymous" />
                   </div>
                   <p className="absolute bottom-6 md:bottom-8 left-0 w-full text-center font-script text-3xl md:text-4xl text-gray-800 rotate-[-2deg]">
                     {['So artsy', 'Vibin', 'Just wow', 'Perfection', 'Iconic', 'Vibes'][i]}
                   </p>
                 </div>
                 
                 {/* Scrapbook Scribble background */}
                 <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#ff69b4] opacity-10 rounded-full filter blur-[50px]"></div>
               </div>

               <div className="text-content w-full md:w-1/2 flex flex-col justify-center relative">
                 <VectorDecoration className="absolute -top-10 -left-10 text-[#8a2be2] w-12 h-12 opacity-40 rotate-[15deg]" icon={<Star />} />
                 <h3 className="font-sans font-black text-4xl md:text-6xl text-[#2d1b2e] uppercase mb-6 leading-none">
                   {['Bold &', 'Natural', 'Authentic', 'Artistic', 'Visionary'][i]} <br/>
                   <span className="text-[#ff69b4] font-hand text-5xl md:text-7xl lowercase italic mt-2 inline-block">{['Beautiful', 'Chaos', 'Soul', 'Mind', 'Grace'][i]}</span>
                 </h3>
                 <p className="font-hand text-2xl md:text-3xl text-gray-600 leading-relaxed max-w-md">
                   {['Embracing every imperfection and making it the masterpiece.', 
                     'When the vibes are this good, you just have to document it.', 
                     'A raw, unfiltered look at what it means to be truly authentic.', 
                     'Blending creativity with everyday life seamlessly.', 
                     'Just a girl living in her own cool world.'][i]}
                 </p>
               </div>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial Split / About Section */}
      <section id="about" className="py-32 px-4 md:px-12 bg-[#2d1b2e] text-[#fff0f5] relative overflow-hidden mt-20">
         {/* Background decor */}
         <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-[#ff69b4] to-transparent rounded-full mix-blend-overlay filter blur-[100px] opacity-30"></div>
         
         <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center z-10 relative">
            <div className="space-y-8">
               <h2 className="text-5xl md:text-7xl font-sans font-black tracking-tight uppercase leading-[0.9]">
                 The <span className="text-[#ff69b4]">Creative</span><br/> Mastermind
               </h2>
               <div className="font-hand text-2xl md:text-4xl text-[#ffb6c1] leading-relaxed max-w-lg">
                 She's not just making things look good. She's changing the way you feel about them. Authentic, natural, and radically bold.
               </div>
               <p className="font-sans text-lg md:text-xl font-light opacity-90 leading-relaxed">
                 Every stroke, every color, every idea stems from a deep well of inspiration. It's about bringing that main character energy to life and spilling a little bit of magic everywhere.
               </p>
            </div>
            <div className="relative flex justify-center">
              <div className="w-64 h-64 md:w-96 md:h-96 rounded-full overflow-hidden border-8 border-[#ff69b4] shadow-[0_0_50px_rgba(255,105,180,0.5)]">
                 <img src={IMAGES[2]} alt="About" className="w-full h-full object-cover" crossOrigin="anonymous" />
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cGF0aCBkPSJNNTAgMEM2NS41IDMxIDgxIDg0IDQ3IDEwMEMxMiA4NCAyNyAzMSA1MCAweiIgZmlsbD0iIzhhMmJlMiIvPjwvc3ZnPg==')] bg-contain bg-no-repeat bg-center animate-spin-slow"></div>
            </div>
         </div>
      </section>

      {/* Footer */}
      <footer className="py-24 px-4 md:px-12 text-center relative overflow-hidden">
        {/* Background scribble */}
        <div className="absolute inset-0 z-0 opacity-5 pointer-events-none">
           <svg width="100%" height="100%" xmlns="http://www.w300.org/2000/svg">
              <path d="M 0 100 Q 200 -50 400 150 T 800 50 T 1200 200" fill="transparent" stroke="#2d1b2e" strokeWidth="2" strokeDasharray="10 10" />
           </svg>
        </div>
        <div className="max-w-4xl mx-auto flex flex-col items-center relative z-10">
          <h2 className="font-script text-7xl md:text-9xl text-[#ff69b4] mb-12 -rotate-6 transform hover:rotate-0 transition-transform duration-500">
            Let's create.
          </h2>
          <div className="flex flex-col md:flex-row gap-6 items-center">
            <a href="mailto:hello@example.com" className="inline-flex items-center gap-3 px-10 py-5 bg-[#8a2be2] text-white font-sans font-bold text-2xl rounded-full hover:bg-[#ff69b4] hover:scale-110 transition-all duration-300 shadow-[0_10px_30px_rgba(138,43,226,0.4)]">
              <Send className="w-6 h-6"/> Say Hello
            </a>
            <a href="https://www.instagram.com/aadipti.uprety_/?hl=en" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 px-10 py-5 bg-transparent border-4 border-[#2d1b2e] text-[#2d1b2e] font-sans font-bold text-2xl rounded-full hover:bg-[#2d1b2e] hover:text-[#fff0f5] hover:scale-110 transition-all duration-300">
              <Instagram className="w-6 h-6"/> Stalk Me
            </a>
          </div>
          
          <div className="mt-24 font-hand text-2xl text-gray-500">
            Crafted with magic &lt;3
          </div>
        </div>
      </footer>
    </div>
  );
}

function VectorDecoration({ className, icon }: { className: string, icon: ReactNode }) {
  return (
    <div className={className}>
      {icon}
    </div>
  )
}

