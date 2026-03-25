import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

export default function Judges() {
  const judges = [
    {
      name: "Dr. Beulah Jeyashree",
      role: "Principal & Secretary",
      company: "Lady Doak College",
      expertise: "Education Leadership & Academic Administration",
      image: "/judges/judge1.jpg"
    },
    {
      name: "Mr. Mohamed Arsath",
      role: "Director of Operation",
      company: "Tarcin",
      expertise: "Full stack | Business Management | Project Handling",
      image: "/judges/judge2.jpg"
    },
    {
      name: "Dr. N. Jayachandra",
      role: "HOD of Computer Science",
      company: "Lady Doak College",
      expertise: "Digital Image Processing & AI",
      image: "/judges/judge3.jpg"
    }
  ];

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.05 }
    }
  };

  const letter = {
    hidden: { opacity: 0, y: 40 },
    show: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 200, damping: 12 }
    }
  };

  const splitText = (text) => text.split("");

  return (
    <section id="judges" className="py-32 bg-white text-slate-900 relative overflow-hidden font-sans border-b-0">
      
      {/* Background Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ 
          backgroundImage: `linear-gradient(#004aad 1.5px, transparent 1.5px), linear-gradient(90deg, #004aad 1.5px, transparent 1.5px)`, 
          backgroundSize: '40px 40px' 
        }} 
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* HEADER SECTION */}
        <div className="mb-24 text-left">
          
          <div className="inline-flex items-center gap-2 mb-8 px-5 py-2 rounded-full bg-white border border-slate-200 shadow-sm">
            <motion.div 
              animate={{ rotate: [0, 15, -15, 0] }} 
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <Star size={14} className="text-[#004aad] fill-[#004aad]" />
            </motion.div>
            <h2 className="text-slate-900 uppercase tracking-[0.2em] font-bold text-[11px]">
              Evaluation Panel
            </h2>
          </div>
          
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none flex flex-wrap items-baseline"
          >
            {/* "Distinguished" - Black */}
            <div className="flex mr-4">
              {splitText("DISTINGUISHED").map((char, i) => (
                <motion.span key={i} variants={letter} className="inline-block text-slate-900">
                  {char}
                </motion.span>
              ))}
            </div>

            {/* "Judges" - Radial Blue Gradient */}
            <div className="flex">
              {splitText("JUDGES").map((char, i) => (
                <motion.span 
                  key={i} 
                  variants={letter} 
                  className="inline-block bg-[radial-gradient(circle,_#2563eb_0%,_#1e3a8a_40%,_#0b1f5e_100%)] bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(37,99,235,0.3)]"
                >
                  {char}
                </motion.span>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "130px" }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="h-[6px] bg-[#004aad] mt-8 rounded-full shadow-lg shadow-blue-200/50" 
          />
        </div>

        {/* JUDGES GRID */}
        <div className="grid md:grid-cols-3 gap-10">
          {judges.map((judge, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              whileHover={{ y: -15 }}
              className="group relative"
            >
              <div className="relative bg-[#f0f8ff] group-hover:bg-white p-10 rounded-[3rem] border border-blue-100 group-hover:border-[#004aad]/30 flex flex-col items-center text-center overflow-hidden h-full transition-all duration-500 group-hover:shadow-[0_20px_50px_rgba(0,74,173,0.15)] group-hover:ring-1 group-hover:ring-[#004aad]/20">
                
                <div className="relative mb-8 flex justify-center w-full">
                  <div className="absolute inset-0 bg-[#004aad]/5 blur-3xl rounded-full scale-150 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  <div className="w-40 h-40 rounded-full border-[6px] border-white group-hover:border-[#004aad]/10 shadow-xl transition-all duration-500 relative z-10 overflow-hidden bg-slate-100">
                    <img
                      src={judge.image}
                      alt={judge.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                    />
                  </div>
                </div>

                <div className="relative z-10 flex flex-col flex-grow w-full">
                  <span className="text-[10px] font-black text-[#004aad] uppercase tracking-[0.3em] mb-3 block opacity-80">
                    {judge.company}
                  </span>
                  
                  <h3 className="text-2xl font-black tracking-tight text-slate-800 mb-2 group-hover:text-[#004aad] transition-colors leading-tight">
                    {judge.name}
                  </h3>
                  
                  <p className="text-slate-500 text-[11px] font-bold uppercase tracking-widest mb-6 min-h-[32px]">
                    {judge.role}
                  </p>
                  
                  <div className="h-[1px] w-12 bg-[#004aad]/10 mx-auto mb-8 group-hover:w-full group-hover:bg-[#004aad]/20 transition-all duration-700" />
                  
                  <div className="bg-white/50 group-hover:bg-slate-50 p-5 rounded-3xl border border-blue-50 group-hover:border-[#004aad]/10 transition-all duration-300 mt-auto">
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest font-black mb-2">
                      Field Expertise
                    </p>
                    <p className="text-[13px] text-slate-700 font-bold leading-relaxed">
                      {judge.expertise}
                    </p>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-[#004aad]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* FOOTER INFO */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.7 }}
          className="text-center mt-24"
        >
          <p className="text-slate-400 text-[10px] uppercase tracking-[0.6em] font-bold mb-4">
            Blind Judging Process • Innovation Metric • Scalability Score
          </p>
          <div className="inline-block h-[1px] w-20 bg-gradient-to-r from-transparent via-[#004aad]/30 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}