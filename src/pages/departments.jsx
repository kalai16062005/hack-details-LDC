import React from "react";
import { motion } from "framer-motion";
import {
  Cpu,
  Globe,
  Shield,
  Rocket,
  GraduationCap,
  Code2,
  Server,
  Layers,
  Star
} from "lucide-react";

export default function Departments() {
  const mainDepartment = {
    title: "Computer Science",
    established: "1994",
    description:
      "The powerhouse of innovation at Lady Doak College, fostering excellence in AI, Data Science, and Software Engineering. Pioneers of the LDC-HACZ 2026 Hackathon.",
    stats: [
      { label: "Faculty", value: "22+" },
      { label: "Lab Systems", value: "180+" },
      { label: "Research Areas", value: "12+" }
    ],
    specializations: [
      "Machine Learning",
      "Cloud Computing",
      "IoT",
      "Data Science"
    ]
  };

  const otherParticipants = [
    { name: "Information Technology", icon: Globe },
    { name: "Artificial Intelligence", icon: Cpu },
    { name: "Cyber Security", icon: Shield },
    { name: "Data Analytics", icon: Layers }
  ];

  return (
    <section id="department" className="py-24 bg-white text-slate-900 relative overflow-hidden font-sans border-b-0">
      
      {/* Background Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ 
          backgroundImage: `linear-gradient(#004aad 1px, transparent 1px), linear-gradient(90deg, #004aad 1px, transparent 1px)`, 
          backgroundSize: '40px 40px' 
        }} 
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* --- HEADING SECTION: STRAIGHT LETTERS (No Italic) --- */}
        <div className="mb-20 text-left">
          <div className="inline-flex items-center gap-2 mb-8 px-5 py-2 rounded-full bg-white border border-slate-200 shadow-sm">
            <motion.div animate={{ rotate: [0, 15, -15, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
              <Star size={14} className="text-[#004aad] fill-[#004aad]" />
            </motion.div>
            <h2 className="text-slate-900 uppercase tracking-[0.2em] font-bold text-[11px]">
              Departmental Analytics
            </h2>
          </div>

          {/* Fixed: Removed 'italic' class for straight text */}
          <h1 className="text-5xl md:text-7xl font-[1000] tracking-tighter uppercase leading-none flex flex-wrap items-center gap-x-5">
            <span className="text-slate-900">TOP</span>
            <span className="bg-[radial-gradient(circle,_#2563eb_0%,_#1e3a8a_40%,_#0b1f5e_100%)] bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(37,99,235,0.3)]">
              PERFORMERS
            </span>
          </h1>

          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "200px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="h-[8px] bg-[#004aad] mt-6 rounded-full shadow-lg" 
          />
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">

          {/* MAIN DEPARTMENT CARD */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 bg-white rounded-[3.5rem] p-10 md:p-14 shadow-[0_20px_60px_-15px_rgba(0,74,173,0.08)] border border-slate-100 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-700 pointer-events-none">
              <Code2 size={240} className="text-[#004aad]" />
            </div>

            <div className="relative z-10">
              <div className="flex items-center gap-6 mb-10">
                <div className="bg-[#004aad] p-5 rounded-[2rem] text-white shadow-2xl shadow-[#004aad]/30 group-hover:scale-110 transition-transform duration-500">
                  <GraduationCap size={36} />
                </div>
                <div>
                  <h2 className="text-3xl md:text-4xl font-black text-slate-800 uppercase tracking-tight leading-none">
                    DEPT OF {mainDepartment.title}
                  </h2>
                  <p className="text-[#004aad] font-black text-[10px] tracking-[0.3em] uppercase mt-3 flex items-center gap-2">
                    <span className="w-8 h-[1px] bg-[#004aad]/30" />
                    ESTD {mainDepartment.established}
                  </p>
                </div>
              </div>

              <p className="text-slate-500 text-lg leading-relaxed mb-12 max-w-xl font-medium">
                {mainDepartment.description}
              </p>

              <div className="grid grid-cols-3 gap-8 mb-12 border-y border-slate-50 py-10">
                {mainDepartment.stats.map((stat, i) => (
                  <div key={i} className="group/stat">
                    <p className="text-3xl font-black text-slate-900 group-hover/stat:text-[#004aad] transition-colors">{stat.value}</p>
                    <p className="text-[9px] uppercase tracking-[0.25em] text-slate-400 font-black mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2.5">
                {mainDepartment.specializations.map((spec, i) => (
                  <span key={i} className="px-5 py-2.5 rounded-2xl text-slate-600 text-[10px] font-black uppercase tracking-widest border border-slate-100 bg-slate-50/50 hover:bg-[#004aad] hover:text-white hover:border-[#004aad] transition-all cursor-default">
                    {spec}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE */}
          <div className="lg:col-span-5 space-y-8">
            <div className="pl-2">
              <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.5em] mb-6 flex items-center gap-4">
                <Rocket className="text-[#004aad] animate-bounce" size={16} />
                Collaborating Units
              </h3>

              <div className="grid gap-4">
                {otherParticipants.map((dept, i) => {
                  const Icon = dept.icon;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      whileHover={{ x: -10, backgroundColor: "#f8fbff" }}
                      className="group flex items-center gap-5 p-5 rounded-[2.2rem] bg-white border border-slate-100 hover:border-[#004aad]/20 transition-all shadow-sm hover:shadow-md"
                    >
                      <div className="bg-slate-50 group-hover:bg-[#004aad] p-3.5 rounded-2xl text-[#004aad] group-hover:text-white transition-colors duration-500 shadow-sm">
                        <Icon size={22} />
                      </div>
                      <div>
                        <h4 className="font-black text-slate-800 uppercase text-sm tracking-tight group-hover:text-[#004aad] transition-colors">
                          {dept.name}
                        </h4>
                        <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1">
                          Integration Active
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-[#004aad] to-[#1e40af] rounded-[3rem] p-10 text-white relative overflow-hidden group shadow-2xl shadow-blue-900/20"
            >
              <div className="absolute -bottom-10 -right-10 opacity-10 group-hover:scale-125 transition-transform duration-1000">
                <Server size={180} />
              </div>

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse shadow-[0_0_10px_#4ade80]" />
                  <span className="text-[10px] uppercase font-black tracking-[0.3em] text-blue-200">
                    Network Sync 2026
                  </span>
                </div>

                <h4 className="text-2xl font-black uppercase mb-4 tracking-tight leading-tight">
                  Cross-disciplinary <br />Innovation
                </h4>

                <p className="text-blue-100/70 text-sm leading-relaxed font-medium mb-0">
                  Breaking academic silos to foster integrated technology solutions for the next generation.
                </p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}