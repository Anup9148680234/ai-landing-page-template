import { useRef } from 'react';
import { Mail,X, Folder, ChevronRight, Terminal, Activity, Database, ShieldAlert } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import './App.css'



gsap.registerPlugin(ScrollTrigger);

const collectionData = [
  {
    video: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_053923_22c0a6a5-313c-474c-85ff-3b50d25e944a.mp4',
    model: 'NX-7.2 Base',
    accuracy: '99.9%'
  },
  {
    video: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_054411_511c1b7a-fb2f-42ef-bf6c-32c0b1a06e79.mp4',
    model: 'SYNT-OMN',
    accuracy: '99.5%'
  },
  {
    video: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_055427_ac7035b5-9f3b-4289-86fc-941b2432317d.mp4',
    model: 'AURA-V4',
    accuracy: '99.8%'
  }
];

export default function App() {
  const container = useRef<HTMLElement>(null);
  
  useGSAP(() => {
    // Sidebar elements entry
    gsap.from('.sidebar-anim', {
      x: -50,
      opacity: 0,
      duration: 1,
      stagger: 0.1,
      ease: 'power3.out'
    });

    // Hero Text animation
    gsap.from('.hero-word', {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.05,
      ease: 'power4.out',
      delay: 0.5
    });

    // Scroll Animations for sections
    const sections = gsap.utils.toArray('.scroll-section') as HTMLElement[];
    sections.forEach((section) => {
      gsap.from(section, {
        scrollTrigger: {
          trigger: section,
          start: 'top 85%',
        },
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      });
    });

    // Grid items stagger
    gsap.from('.grid-item', {
      scrollTrigger: {
        trigger: '.grid-container',
        start: 'top 80%'
      },
      scale: 0.9,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power2.out'
    });

  }, { scope: container });

  return (
    <main ref={container} className="relative bg-background min-h-screen text-cream font-mono flex flex-col lg:flex-row overflow-x-hidden selection:bg-neon selection:text-black">
      <div className="grid-bg fixed inset-0 z-0 pointer-events-none"></div>
      <div className="scanline fixed inset-0 z-50 pointer-events-none opacity-50"></div>
      
      {/* SIDEBAR */}
      <aside className="relative z-40 w-full lg:w-[320px] bg-panel/90 backdrop-blur-xl border-b lg:border-b-0 lg:border-r border-neon/20 p-6 flex flex-col lg:h-screen lg:sticky lg:top-0">
        <div className="sidebar-anim flex items-center mb-12">
          <div className="w-8 h-8 bg-neon mr-4 animate-pulse rounded-sm"></div>
          <h1 className="font-grotesk text-2xl uppercase tracking-widest text-white">Aethon.AI</h1>
        </div>

        <nav className="sidebar-anim flex flex-col space-y-6 mb-auto lg:mt-6">
          {['Core Systems', 'Neural Models', 'Compute Grid', 'Research Data', 'Node Contact'].map((link, idx) => (
            <a key={link} href="#" className="font-grotesk text-sm uppercase text-cream/70 hover:text-neon transition-colors flex items-center group">
               <span className="w-4 h-[2px] bg-neon/50 mr-4 group-hover:w-8 transition-all"></span>
               {link}
            </a>
          ))}
        </nav>

        <div className="sidebar-anim hidden lg:block mt-12 mb-8 border border-neon/20 p-4 bg-background/50 relative overflow-hidden cyber-panel">
           <video 
            autoPlay loop muted playsInline 
            className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-screen grayscale"
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_055729_72d66327-b59e-4ae9-bb70-de6ccb5ecdb0.mp4"
          />
          <div className="relative z-10 flex flex-col space-y-2 text-xs text-neon/80 font-mono tracking-wider">
            <div>SYS.STATUS : <span className="text-white">ONLINE</span></div>
            <div>NET.LOAD : <span className="animate-pulse">89.4%</span></div>
            <div>SECURITY : OPTIMAL</div>
          </div>
        </div>

        <div className="sidebar-anim flex justify-center lg:justify-start space-x-4 mt-8 lg:mt-auto pt-6 border-t border-white/5">
          {[Mail, X, Folder].map((Icon, i) => (
            <a key={i} href="#" className="w-10 h-10 flex items-center justify-center border border-white/10 hover:border-neon hover:text-neon transition-all bg-background/50 rounded-sm">
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="relative z-10 flex-1 flex flex-col w-full h-full bg-background/50">
        
        {/* SECTION 1: HERO */}
        <section className="relative w-full min-h-[90vh] lg:min-h-screen flex items-center p-6 sm:p-12 lg:p-24 border-b border-neon/20 overflow-hidden">
           <div className="absolute inset-0 z-0 pointer-events-none">
             <video 
              autoPlay loop muted playsInline 
              className="w-full h-full object-cover"
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_045634_e1c98c76-1265-4f5c-882a-4276f2080894.mp4"
             />
           </div>

           <div className="relative z-10 flex flex-col w-full max-w-5xl mx-auto lg:ml-0 lg:pl-16">
             <div className="flex items-center space-x-2 text-neon mb-6 hero-word text-xs tracking-[0.2em] font-bold uppercase">
               <Activity className="w-4 h-4" />
               <span>Initialization Protocol V.9</span>
             </div>
             
             <h2 className="font-grotesk text-[60px] sm:text-[80px] xl:text-[110px] uppercase leading-[0.9] text-white tracking-widest drop-shadow-2xl">
                <div className="overflow-hidden"><div className="hero-word">SYNDICATE</div></div>
                <div className="overflow-hidden"><div className="hero-word text-neon" style={{textShadow: "0 0 40px rgba(0,240,255,0.4)"}}>COMPUTING</div></div>
                <div className="overflow-hidden"><div className="hero-word">REDEFINED.</div></div>
             </h2>

             <p className=" bg-neon/30 text-black mt-32 max-w-lg hero-word text-sm sm:text-base leading-relaxed border-l-2 border-neon/50 pl-4">
               Aethon.AI unifies distributed nodes into a singular, highly efficient neural processing entity. 
               We build systems that learn, adapt, and outpace logical bounds.
             </p>

             <div className="mt-12 hero-word flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
               <button className="cyber-panel px-8 py-4 font-mono text-neon font-bold text-sm tracking-widest hover:bg-neon/10 transition-colors uppercase flex items-center justify-center sm:justify-start">
                 Initialize <ChevronRight className="ml-2 w-4 h-4" />
               </button>
               <button className="bg-gray-500/70 border border-white px-8 py-4 font-mono text-white text-sm tracking-widest hover:bg-white/5 transition-colors uppercase flex items-center justify-center sm:justify-start">
                 View Docs
               </button>
             </div>
           </div>
        </section>

        {/* SECTION 2: ARCHITECTURE */}
        <section className="scroll-section relative w-full p-6 sm:p-12 lg:p-24 border-b border-neon/20 bg-panel/80 backdrop-blur-sm">
          <div className="flex flex-col xl:flex-row gap-16 items-center">
            <div className="w-full xl:w-5/12 flex flex-col">
               <div className="font-condiment text-neon text-4xl mb-4 text-shadow-glow">Architecture</div>
               <h3 className="font-grotesk text-4xl sm:text-5xl lg:text-6xl uppercase leading-none mb-6">
                 Decentralized<br/>Cognition
               </h3>
               <p className="text-cream/70 text-sm leading-relaxed mb-10 border-l border-white/10 pl-6">
                 By leveraging a global network of specialized compute nodes, 
                 we ensure zero downtime and absolute resilience for deep learning tasks. 
                 The central core distributes weights in microseconds.
               </p>
               
               <div className="space-y-4 font-mono text-sm bg-background/50 p-6 cyber-panel">
                 <div className="flex justify-between border-b border-white/10 pb-3">
                   <span className="text-cream/50 tracking-wider">PROCESS CORE</span>
                   <span className="text-neon font-bold">QUANTUM-READY</span>
                 </div>
                 <div className="flex justify-between border-b border-white/10 pb-3">
                   <span className="text-cream/50 tracking-wider">DATA ROUTING</span>
                   <span className="text-neon font-bold">ENCRYPTED P2P</span>
                 </div>
                 <div className="flex justify-between pt-1">
                   <span className="text-cream/50 tracking-wider">FAILOVER</span>
                   <span className="text-neon font-bold">0.02ms</span>
                 </div>
               </div>
            </div>

            <div className="w-full xl:w-7/12 cyber-panel relative min-h-[400px] sm:min-h-[500px]">
               <video 
                autoPlay loop muted playsInline 
                className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-lighten"
                src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_151551_992053d1-3d3e-4b8c-abac-45f22158f411.mp4"
              />
              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end border-t border-neon/30 pt-4 bg-background/80 backdrop-blur-md p-4 shadow-[0_0_20px_rgba(0,240,255,0.1)]">
                 <div>
                   <div className="text-[10px] text-neon/70 mb-1 tracking-widest uppercase">Node Cluster Alpha</div>
                   <div className="text-sm font-bold tracking-widest">OPERATIONAL</div>
                 </div>
                 <Terminal className="text-neon w-6 h-6 animate-pulse" />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: MODELS GRID */}
        <section className="scroll-section w-full p-6 sm:p-12 lg:p-24 bg-background/90 min-h-screen border-b border-neon/20">
           <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 border-b border-white/10 pb-8">
             <div>
               <div className="flex items-center text-neon text-xs mb-3 uppercase tracking-widest font-bold">
                 <Database className="w-4 h-4 mr-2" /> Model Registry
               </div>
               <h2 className="font-grotesk text-4xl sm:text-6xl uppercase leading-none tracking-wide">
                 Active Entities
               </h2>
             </div>
             
             <button className="mt-6 md:mt-0 cyber-panel px-6 py-3 font-mono text-xs text-neon hover:bg-neon/10 transition tracking-widest">
               SYNC REPOSITORY
             </button>
           </div>

           <div className="grid-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 2xl:grid-cols-3 gap-8">
             {collectionData.map((item, idx) => (
               <div key={idx} className="grid-item cyber-panel flex flex-col group cursor-pointer hover:border-neon transition-colors duration-500 bg-background">
                 <div className="relative w-full h-[250px] sm:h-[300px] border-b border-neon/20 overflow-hidden bg-black">
                   <video 
                     autoPlay loop muted playsInline 
                     className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 blur-[2px] group-hover:blur-none"
                     src={item.video}
                   />
                   <div className="absolute top-4 left-4 border border-neon text-neon text-[10px] font-bold px-2 py-1 uppercase backdrop-blur-sm bg-black/50">
                     LIVE FEED
                   </div>
                 </div>
                 
                 <div className="p-6 flex flex-col bg-panel/80">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <div className="text-[10px] text-cream/50 mb-1 tracking-[0.2em] uppercase">Designation</div>
                        <div className="text-xl font-bold uppercase tracking-wide">{item.model}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-[10px] text-cream/50 mb-1 tracking-[0.2em] uppercase">Accuracy</div>
                        <div className="text-neon font-bold text-xl">{item.accuracy}</div>
                      </div>
                    </div>
                    
                    <div className="w-full bg-white/10 h-[2px] relative overflow-hidden mt-auto">
                       <div className="absolute inset-y-0 left-0 bg-neon w-[95%]"></div>
                    </div>
                 </div>
               </div>
             ))}
           </div>
        </section>

        {/* SECTION 4: CTA */}
        <section className="scroll-section w-full p-6 sm:p-12 lg:p-24 relative overflow-hidden bg-black flex items-center justify-center min-h-[60vh]">
          <div className="absolute inset-0 opacity-60 pointer-events-none">
            <video 
              autoPlay loop muted playsInline 
              className="w-full h-full object-cover"
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_055729_72d66327-b59e-4ae9-bb70-de6ccb5ecdb0.mp4"
            />
          </div>
          
          <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto py-12 cyber-panel px-8 sm:px-16 py-16 bg-background/80">
            <ShieldAlert className="w-16 h-16 text-neon mb-8" />
            <h2 className="font-grotesk text-4xl sm:text-6xl lg:text-7xl uppercase mb-6 leading-none tracking-widest">
              Override The <br/> <span className="text-neon">Simulation</span>
            </h2>
            <p className="text-cream/60 max-w-lg mb-10 text-sm tracking-wide font-mono leading-relaxed">
              Connect your systems to the Aethon grid today and experience unrestrained computational velocity.
            </p>
            <button className="bg-neon text-black px-12 py-5 font-mono font-bold text-sm sm:text-base hover:bg-white transition-all uppercase tracking-[0.2em] shadow-[0_0_30px_rgba(0,240,255,0.4)]">
              Establish Uplink
            </button>
          </div>
        </section>
        
      </div>
    </main>
  );
}

