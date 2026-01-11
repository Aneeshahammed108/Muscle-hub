import React from 'react';
import { Target, Zap, Award, Users, ArrowRight, Dumbbell, Clock, TrendingUp, Shield, Heart } from 'lucide-react';

const About = () => {
  return (
    <div className="w-full bg-[#030303] text-white overflow-x-hidden font-sans selection:bg-blue-600 selection:text-white">
      
      {/* ==================== 1. THE MONOLITH HERO ==================== */}
      <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
        {/* Background Layer with slow zoom effect */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
            alt="Gym Atmosphere" 
            className="w-full h-full object-cover opacity-50 scale-110 animate-[pulse-slow_10s_ease-in-out_infinite_alternate]" 
          />
          {/* Cinematic grading overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-black via-[#030303]/80 to-[#030303]"></div>
        </div>

        {/* Content Layer */}
        <div className="relative z-20 text-center px-6 max-w-7xl mx-auto mt-20">
          <p className="text-blue-500 font-bold tracking-[0.3em] uppercase text-xs mb-6 animate-fade-in-up">
            The Definitive Athletic Experience
          </p>
          
          {/* Editorial Headline Structure */}
          <h1 className="text-7xl md:text-9xl lg:text-[11rem] font-black tracking-tighter leading-[0.85] mb-10 mix-blend-overlay opacity-90 select-none">
            FORGE <br />
            LEGACY.
          </h1>
          
          <div className="max-w-xl mx-auto relative">
            {/* Decorative vertical line */}
            <div className="absolute left-0 top-2 w-[2px] h-12 bg-blue-600/50 hidden md:block"></div>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed font-light pl-0 md:pl-8 text-left md:text-center">
              We exist at the intersection of brutality and elegance. UFC GYM is not just a facility; it is a crucible designed to reveal your highest potential.
            </p>
          </div>
        </div>

        {/* Abstract Scroll Element */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-40 mix-blend-overlay">
          <div className="w-[1px] h-24 bg-gradient-to-b from-white to-transparent"></div>
          <span className="text-[10px] uppercase tracking-[0.4em] rotate-90 origin-left translate-y-8">Explore</span>
        </div>
      </section>


      {/* ==================== 2. THE ORIGIN NARRATIVE (Editorial Layout) ==================== */}
      <section className="py-32 px-6 md:px-16 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left: Text Narrative */}
            <div className="lg:col-span-5 relative z-20">
              <h4 className="text-blue-500 font-bold tracking-widest text-sm mb-8 uppercase flex items-center gap-3">
                <span className="w-8 h-[1px] bg-blue-500"></span>
                Our Origin
              </h4>
              <h2 className="text-5xl md:text-7xl font-black leading-[0.9] mb-12">
                Born from <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-white to-white">Combat.</span>
              </h2>
              
              <div className="space-y-8 text-gray-400 text-lg leading-relaxed font-light">
                <p className="first-letter:text-5xl first-letter:font-bold first-letter:text-white first-letter:mr-3 first-letter:float-left">
                  It started with a simple, undeniable truth: elite athletes train differently. In 2010, we set out to bridge the gap between professional combat sports training and the world of fitness.
                </p>
                <p>
                  We rejected the neon-lit, machine-filled mediocrity of standard gyms. Instead, we built a sanctuary for discipline, resilience, and true athletic development. This is ground zero for transformation.
                </p>
              </div>

              <div className="mt-16 flex items-center gap-8">
                <div className="text-2xl font-black italic text-gray-600">UFC GYM</div>
                <div className="h-[1px] w-20 bg-gray-800"></div>
                <span className="text-sm font-bold text-gray-500 tracking-wider">EST. 2010</span>
              </div>
            </div>

            {/* Right: Overlapping Image Composition */}
            <div className="lg:col-span-7 relative h-[700px] lg:-ml-20 mt-20 lg:mt-0 z-10 pointer-events-none">
               {/* Background Glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-900/20 rounded-full blur-[150px]"></div>
              
              {/* Main Image - FIXED URL */}
              <div className="absolute top-0 right-0 w-[90%] h-[80%] grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out">
                <img 
                  src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1920&auto=format&fit=crop" 
                  className="w-full h-full object-cover rounded-sm shadow-2xl shadow-black/50" 
                  alt="Training" 
                />
                {/* Dark overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-transparent opacity-60"></div>
              </div>

              {/* Overlapping Image - FIXED URL */}
              <div className="absolute bottom-0 left-0 w-[60%] h-[50%] border-[10px] border-[#030303] shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1000&auto=format&fit=crop" 
                  className="w-full h-full object-cover rounded-sm" 
                  alt="Focus" 
                />
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* ==================== 3. IMPACT STATS (Minimalist) ==================== */}
      <section className="py-20 bg-[#030303] border-y border-white/5 relative z-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-0 divide-x-0 md:divide-x divide-white/10">
          {[
            { number: "150+", label: "Global Locations", icon: TrendingUp },
            { number: "500k+", label: "Active Members", icon: Users },
            { number: "1,200+", label: "Elite Coaches", icon: Award },
            { number: "15", label: "Years of Dominance", icon: Shield },
          ].map((stat, i) => (
             <div key={i} className="flex flex-col items-center justify-center text-center group">
                <stat.icon className="text-blue-600 mb-6 opacity-50 group-hover:opacity-100 transition-opacity" size={32} />
                <span className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600 tracking-tight">
                  {stat.number}
                </span>
                <span className="text-gray-400 text-xs font-bold uppercase tracking-[0.2em] mt-4">
                  {stat.label}
                </span>
             </div>
          ))}
        </div>
      </section>


      {/* ==================== 4. THE BLUEPRINT (Dark Glass Bento Grid) ==================== */}
      <section className="py-32 relative overflow-hidden">
        {/* Background Atmospheric Effect */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-[1000px] h-[1000px] bg-blue-950/30 rounded-full blur-[200px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 md:px-16 relative z-10">
          <div className="mb-24 max-w-2xl">
            <h2 className="text-5xl font-black mb-6 leading-none">The <span className="text-blue-500">Blueprint</span>.</h2>
            <p className="text-gray-400 text-lg font-light">We don't follow trends. We set standards. This is the foundation of the UFC GYM experience.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[minmax(200px,auto)]">
            
            {/* Feature 1: The Arena (Large horizontal) */}
            <div className="md:col-span-8 relative group overflow-hidden rounded-3xl bg-[#0a0a0a] border border-white/5 shadow-2xl hover:border-blue-500/30 transition-all duration-500">
              <img src="https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=1200&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-50 group-hover:scale-105 transition-all duration-1000" alt="Arena" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-12 max-w-lg">
                <Dumbbell className="text-blue-500 mb-6 h-10 w-10" />
                <h3 className="text-3xl font-bold text-white mb-4">The Arena</h3>
                <p className="text-gray-300 font-light leading-relaxed">Not just a gym floor. A proving ground equipped with the highest caliber machinery, free weights, and functional training zones in the world.</p>
              </div>
            </div>

            {/* Feature 2: Coaching (Tall vertical) */}
            <div className="md:col-span-4 md:row-span-2 relative group overflow-hidden rounded-3xl bg-[#0a0a0a] border border-white/5 shadow-2xl hover:border-blue-500/30 transition-all duration-500 p-10 flex flex-col justify-end">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-blue-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
               <Users className="text-blue-500 mb-auto h-10 w-10 opacity-50 group-hover:opacity-100 transition-opacity" />
               <h3 className="text-3xl font-bold text-white mb-4">Elite Coaching</h3>
               <p className="text-gray-300 font-light leading-relaxed mb-8">Our coaches aren't just certified; they are former champions, pro athletes, and masters of human performance.</p>
               <img src="https://images.unsplash.com/photo-1594381898411-846e7d193883?w=600&auto=format&fit=crop" alt="Coach" className="w-full h-64 object-cover rounded-2xl grayscale group-hover:grayscale-0 transition-all duration-700" />
            </div>

             {/* Feature 3: Community (Small) */}
             <div className="md:col-span-4 relative group overflow-hidden rounded-3xl bg-[#0a0a0a] border border-white/5 shadow-2xl hover:border-blue-500/30 transition-all duration-500 p-10">
                <Heart className="text-blue-500 mb-6 h-8 w-8" />
                <h3 className="text-2xl font-bold text-white mb-3">The Tribe</h3>
                <p className="text-gray-400 font-light text-sm">A collective of driven individuals. Iron sharpens iron.</p>
            </div>

             {/* Feature 4: Recovery (Small) */}
             <div className="md:col-span-4 relative group overflow-hidden rounded-3xl bg-[#0a0a0a] border border-white/5 shadow-2xl hover:border-blue-500/30 transition-all duration-500 p-10">
                <Zap className="text-blue-500 mb-6 h-8 w-8" />
                <h3 className="text-2xl font-bold text-white mb-3">Recovery</h3>
                <p className="text-gray-400 font-light text-sm">Advanced protocols to rebuild faster and stronger.</p>
            </div>

          </div>
        </div>
      </section>


      {/* ==================== 5. THE COLLECTIVE (Sleek Team Grid) ==================== */}
      <section className="py-32 px-6 md:px-16 max-w-7xl mx-auto border-t border-white/5">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <h2 className="text-5xl font-black mb-4">The <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-white">Collective</span>.</h2>
            <p className="text-gray-400 text-lg font-light max-w-md">The minds shaping the future of human performance.</p>
          </div>
          <a href="#" className="group flex items-center gap-3 text-white/70 hover:text-blue-500 transition-colors tracking-widest text-sm font-bold uppercase">
            See All Coaches
            <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { name: "Alex Rivera", role: "Head of Performance", img: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=800&auto=format&fit=crop" },
            { name: "Sarah Jenkins", role: "Strength & Conditioning", img: "https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?w=800&auto=format&fit=crop" },
            { name: "Marcus Thorne", role: "Combat Sports Lead", img: "https://images.unsplash.com/photo-1594381898411-846e7d193883?w=800&auto=format&fit=crop" },
            { name: "Dr. Lisa Kim", role: "Mobility & Recovery", img: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=800&auto=format&fit=crop" },
          ].map((coach, i) => (
            <div key={i} className="group relative overflow-hidden rounded-[2rem] h-[450px] bg-[#0a0a0a]">
              <img src={coach.img} alt={coach.name} className="absolute inset-0 w-full h-full object-cover opacity-70 grayscale group-hover:grayscale-0 group-hover:scale-110 group-hover:opacity-100 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-[#030303]/40 to-transparent opacity-90"></div>
              
              {/* Nameplate */}
              <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-[#030303] to-transparent">
                <div className="border-l-2 border-blue-500 pl-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                   <h3 className="text-2xl font-bold text-white mb-1">{coach.name}</h3>
                   <p className="text-blue-400 font-bold uppercase tracking-wider text-xs">{coach.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default About;