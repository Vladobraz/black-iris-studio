import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle, Send, Mail } from 'lucide-react';

export default function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const projects = [
    {
      id: 1,
      title: "MARINA YACHTS",
      desc: "Luxury Yacht Charters in Dubai Marina. Dark mode, fluid glassmorphism and responsive booking.",
      tech: "REACT • TAILWIND • GLASSMORPHISM",
      image: "/yachts.jpg",
      link: "https://marina-luxury-yachts.vercel.app/"
    },
    {
      id: 2,
      title: "THE CABIN",
      desc: "Atmospheric Forest Retreats. Deep pine-green organic minimalism with custom geometric layouts.",
      tech: "NEXT.JS • TAILWIND • CLIP-PATH",
      image: "/forest.jpg",
      link: "https://luxury-cabin.vercel.app/"
    },
    {
      id: 3,
      title: "AURA AUTO",
      desc: "High-Performance Supercar Rental. Aggressive carbon-black styling with glowing platform highlights.",
      tech: "REACT • 3D TRANSFORMS • VERCEL",
      image: "/cars.jpg",
      link: "https://aura-auto-dubai.vercel.app/"
    }
  ];

  return (
    <div className="min-h-screen bg-[#030303] text-[#F5F5F7] relative selection:bg-indigo-500/30 overflow-x-hidden">
      
      <div 
        className="pointer-events-none fixed inset-0 z-50 transition-opacity duration-300"
        style={{
          background: `radial-gradient(500px circle at ${mousePos.x}px ${mousePos.y}px, rgba(79, 70, 229, 0.12), transparent 80%)`
        }}
      />

      <div className="fixed top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-indigo-900/20 rounded-full blur-[150px] pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-purple-900/10 rounded-full blur-[150px] pointer-events-none z-0" />

      <header className="fixed top-0 w-full z-40 backdrop-blur-xl bg-[#030303]/50 border-b border-white/5 transition-all duration-500 hover:bg-[#030303]/80">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-xl font-serif tracking-widest font-semibold text-white">BLACK IRIS</div>
          <a href="#contact" className="text-xs uppercase tracking-widest border border-white/20 px-6 py-2.5 rounded-full hover:bg-white hover:text-black transition-all duration-500 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]">
            Let's Talk
          </a>
        </div>
      </header>

      <div className="relative z-10">
        <section className="pt-48 pb-32 px-6 max-w-7xl mx-auto flex flex-col justify-center min-h-[70vh]">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h1 className="font-serif text-5xl md:text-7xl lg:text-[7rem] leading-[1.05] mb-8 max-w-5xl text-white">
              WE CRAFT DIGITAL <br/>
              <span className="italic text-indigo-200/80">MASTERPIECES.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl font-light leading-relaxed">
              Black Iris is a boutique web studio in Dubai building premium, high-performance websites for luxury brands, real estate, and elite services.
            </p>
          </motion.div>
        </section>

        <section className="px-6 py-32 max-w-7xl mx-auto border-t border-white/5">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-400/80 mb-16"
          >
            Selected Works — 2026
          </motion.h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {projects.map((p, i) => (
              <motion.div 
                key={p.id}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: i * 0.2 }}
                className="group relative flex flex-col bg-[#0a0a0a]/60 backdrop-blur-md border border-white/5 rounded-2xl overflow-hidden hover:border-indigo-500/40 transition-all duration-500 hover:shadow-[0_0_40px_rgba(79,70,229,0.15)] hover:-translate-y-2"
              >
                
                <div className="h-72 w-full overflow-hidden relative border-b border-white/5 bg-black/50">
                  <img 
                    src={p.image} 
                    alt={p.title} 
                    className="w-full h-full object-cover object-top scale-100 group-hover:scale-105 transition-transform duration-[1.5s] ease-out opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent opacity-50" />
                </div>

                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="font-serif text-2xl mb-3 text-white group-hover:text-indigo-200 transition-colors duration-500">{p.title}</h3>
                  <p className="text-sm text-gray-400 mb-6 flex-grow leading-relaxed">{p.desc}</p>
                  
                  <div className="text-[10px] font-bold uppercase tracking-widest text-indigo-500/80 mb-8">
                    {p.tech}
                  </div>

                  <a 
                    href={p.link} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center justify-between w-full border border-white/10 bg-white/[0.02] px-6 py-4 rounded-xl hover:bg-white hover:text-black transition-all duration-500 group/btn"
                  >
                    <span className="text-sm font-medium tracking-wide">View Live Site</span>
                    <ArrowUpRight className="w-5 h-5 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="contact" className="px-6 py-40 max-w-7xl mx-auto text-center border-t border-white/5 mt-10">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl mb-16 text-white">READY TO ELEVATE <br/><span className="italic text-indigo-200/60">YOUR BRAND?</span></h2>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <a href="https://wa.me/79964502074" target="_blank" rel="noreferrer" className="flex items-center gap-3 bg-white/[0.03] border border-white/10 hover:border-green-500/50 hover:bg-green-500/10 hover:shadow-[0_0_20px_rgba(34,197,94,0.2)] px-8 py-5 rounded-full transition-all duration-300 w-full md:w-auto justify-center group/icon">
                <MessageCircle className="w-5 h-5 text-green-400 group-hover/icon:scale-110 transition-transform" />
                <span className="font-medium tracking-wide">WhatsApp</span>
              </a>
              
              <a href="https://t.me/black_iris_studio" target="_blank" rel="noreferrer" className="flex items-center gap-3 bg-white/[0.03] border border-white/10 hover:border-blue-500/50 hover:bg-blue-500/10 hover:shadow-[0_0_20px_rgba(59,130,246,0.2)] px-8 py-5 rounded-full transition-all duration-300 w-full md:w-auto justify-center group/icon">
                <Send className="w-5 h-5 text-blue-400 group-hover/icon:scale-110 transition-transform" />
                <span className="font-medium tracking-wide">Telegram</span>
              </a>

              <a href="mailto:hello.blackiris.studio@gmail.com" className="flex items-center gap-3 bg-white text-black px-8 py-5 rounded-full hover:bg-gray-200 hover:scale-105 transition-all duration-300 w-full md:w-auto justify-center font-bold">
                <Mail className="w-5 h-5" />
                <span className="tracking-wide">Send Email</span>
              </a>
            </div>
            
            <div className="mt-40 text-[10px] font-bold text-gray-600 uppercase tracking-[0.3em]">
              © 2026 BLACK IRIS STUDIO. DUBAI, UAE.
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  );
}