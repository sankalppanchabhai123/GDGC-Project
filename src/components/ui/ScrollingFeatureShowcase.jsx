import React, { useState, useEffect, useRef } from "react";
import {
  Github,
  ExternalLink,
  Code2,
  CheckCircle2,
  Clock,
  Layers,
  Users,
} from "lucide-react";
import { getProjects } from "../../getData/getProjectsData"; // 👈 your fetch function

/* ✅ Keep your existing static data as fallback */
const fallbackSlidesData = [
  {
    title: "AI Code Generator",
    description:
      "A web-based AI tool that converts plain English instructions into clean, production-ready code.",
    image:
      "https://images.unsplash.com/photo-1564865878688-9a244444042a?q=80&w=2070&auto=format&fit=crop",
    technologies: ["React", "TensorFlow", "Node.js", "Firebase"],
    status: "ongoing",
    members: ["Dev One", "Dev Two"],
    liveLink: "#",
    githubLink: "#",
  },
];

export default function ScrollingFeatureShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slidesData, setSlidesData] = useState([]); // 👈 state instead of const
  const scrollContainerRef = useRef(null);

  /* 🔥 FIREBASE FETCH (Only logic added) */
  useEffect(() => {
    async function fetchProjects() {
      try {
        const data = await getProjects();

        if (!data || data.length === 0) {
          setSlidesData(fallbackSlidesData);
        } else {
          const mapped = data.map((p) => ({
            title: p.title || "Untitled",
            description: p.description || "",
            image: p.imageUrl || "",
            technologies: p.technologies || [],
            status: p.status || "ongoing",
            members: p.members || [],
            liveLink: p.liveLink || "#",
            githubLink: p.githubLink || "#",
          }));

          setSlidesData(mapped);
        }
      } catch (error) {
        console.error("Firebase fetch failed:", error);
        setSlidesData(fallbackSlidesData);
      }
    }

    fetchProjects();
  }, []);

  /* 🔥 SCROLL LOGIC (UNCHANGED — just small safety fix) */
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || slidesData.length === 0) return;

    const handleScroll = () => {
      const scrollableHeight =
        container.scrollHeight - window.innerHeight;

      const stepHeight =
        scrollableHeight / slidesData.length || 1;

      const index = Math.min(
        slidesData.length - 1,
        Math.floor(container.scrollTop / stepHeight)
      );

      setActiveIndex(index);
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, [slidesData]);

  const getStatusStyle = (status) => {
    switch (status) {
      case "completed":
        return "text-emerald-400 border-emerald-500/20 bg-emerald-500/5";
      case "ongoing":
        return "text-blue-400 border-blue-500/20 bg-blue-500/5";
      default:
        return "text-amber-400 border-amber-500/20 bg-amber-500/5";
    }
  };
  
  return (
    <div className="bg-[#0a0a0a]">
      <div
        ref={scrollContainerRef}
        className="h-screen w-full overflow-y-auto no-scrollbar"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        <div style={{ height: `${slidesData.length * 100}vh` }}>
          {/* Main Container: Added pt-[80px] to push content below Navbar */}
          <div className="main-container sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
            <div className="custom-glow absolute rounded-full" />

            <div className="grid grid-cols-1 md:grid-cols-2 h-full w-full max-w-7xl mx-auto z-10">
              <div className="left-section-container relative flex flex-col justify-center border-r border-white/5">
                {/* Adjusted top value to avoid navbar overlap */}
                {/* --- PAGINATION (Now Vertical & Centered) --- */}
                <div className="pagination-dots fixed left-4 md:left-8 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-50">
                  {slidesData.map((_, index) => (
                    <div
                      key={index}
                      className={`rounded-full transition-all duration-500 cursor-pointer ${
                        index === activeIndex
                          ? "h-12 w-1 bg-indigo-500" // Active: Tall and colored
                          : "h-6 w-1 bg-white/10 hover:bg-white/30" // Inactive: Short and dim
                      }`}
                      onClick={() => {
                        // Optional: Add smooth scroll to section logic here
                        const container = scrollContainerRef.current;
                        const stepHeight =
                          (container.scrollHeight - window.innerHeight) /
                          (slidesData.length - 1);
                        container.scrollTo({
                          top: index * stepHeight,
                          behavior: "smooth",
                        });
                      }}
                    />
                  ))}
                </div>

                <div className="relative h-full flex items-center">
                  {slidesData.map((slide, index) => (
                    <div
                      key={index}
                      className={`absolute inset-0 transition-all duration-700 flex flex-col justify-center ${
                        index === activeIndex
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-10 pointer-events-none"
                      }`}
                    >
                      <div
                        className={`transition-all duration-1000 transform ${activeIndex === index ? "translate-x-0 opacity-100" : "-translate-x-12 opacity-0"}`}
                      >
                        <div className="header-meta flex items-center">
                          <span
                            className={`status-badge border text-[9px] md:text-[10px] font-black uppercase tracking-widest flex items-center ${getStatusStyle(slide.status)}`}
                          >
                            {slide.status === "completed" ? (
                              <CheckCircle2 size={12} />
                            ) : (
                              <Clock size={12} />
                            )}
                            {slide.status}
                          </span>
                          <div className="divider-line bg-white/10" />
                          <span className="text-white/40 font-mono text-[9px] md:text-[10px] uppercase tracking-tighter">
                            Project 0{index + 1}
                          </span>
                        </div>

                        {/* Responsive Font Sizes */}
                        <h2 className="project-title text-3xl sm:text-4xl md:text-6xl font-black italic uppercase leading-[0.9] tracking-tighter text-white">
                          {slide.title.split(" ").map((word, i) => (
                            <span
                              key={i}
                              className={
                                i % 2 === 1 ? "text-indigo-500 block" : "block"
                              }
                            >
                              {word}
                            </span>
                          ))}
                        </h2>

                        <p className="project-description text-gray-400 text-base md:text-lg leading-relaxed border-l-2 border-indigo-500/30">
                          {slide.description}
                        </p>

                        <div className="tech-stack-grid grid grid-cols-2">
                          <div>
                            <div className="label-spacing flex items-center text-white/30 text-[10px] font-black uppercase tracking-widest">
                              <Code2 size={14} /> Built With
                            </div>
                            <div className="flex flex-wrap tech-badge-gap">
                              {slide.technologies.map((tech, i) => (
                                <span
                                  key={i}
                                  className="tech-badge text-xs font-bold text-indigo-300 bg-indigo-500/10 rounded"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div>
                            <div className="label-spacing flex items-center text-white/30 text-[10px] font-black uppercase tracking-widest">
                              <Users size={14} /> Contributors
                            </div>
                            <div className="contributor-list flex">
                              {slide.members.map((member, i) => (
                                <div
                                  key={i}
                                  className="member-avatar w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#151515] border-2 border-[#0a0a0a] flex items-center justify-center text-[10px] font-bold ring-1 ring-white/10 text-white"
                                >
                                  {member
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="action-links-container flex items-center">
                          <a
                            href={slide.liveLink}
                            className="live-btn group relative flex items-center bg-white text-black rounded-full font-black overflow-hidden transition-transform active:scale-95"
                          >
                            <span className="relative z-10 flex items-center gap-2 text-sm md:text-base">
                              VIEW LIVE <ExternalLink size={18} />
                            </span>
                            <div className="absolute inset-0 bg-indigo-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                          </a>
                          <a
                            href={slide.githubLink}
                            className="github-btn rounded-full border border-white/10 hover:bg-white/5 transition-colors text-white"
                          >
                            <Github size={20} />
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* --- RIGHT SECTION --- */}
              <div className="right-section-container hidden md:flex items-center justify-center">
                <div className="image-frame relative aspect-square w-[75%] max-w-[420px] overflow-hidden rounded-[2rem] shadow-2xl border border-white/10">
                  {/* ... image content same as before */}
                  <div
                    className="absolute w-full h-full transition-transform duration-700"
                    style={{ transform: `translateY(-${activeIndex * 100}%)` }}
                  >
                    {slidesData.map((slide, index) => (
                      <div key={index} className="w-full h-full relative">
                        <img
                          src={slide.image}
                          alt={slide.title}
                          className="w-full h-full object-cover grayscale-[20%]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        
        /* Navbar Offset - Adjust 80px to match your actual navbar height */
        .main-container { 
          padding-top: 80px; 
        }

        /* Responsive Container Padding */
        .left-section-container { padding: 1.5rem; }
        @media (min-width: 768px) {
          .left-section-container { padding: 4rem; }
        }

       .pagination-dots { 
  /* Removing previous horizontal absolute positioning */
  position: fixed; 
  left: 1.5rem; 
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  z-index: 100;
}
     @media (min-width: 768px) {
  .pagination-dots { 
    left: 2.5rem; 
  }
}

        /* Header responsiveness */
        .header-meta { gap: 0.75rem; margin-bottom: 1.5rem; }
        .divider-line { height: 1px; width: 2rem; }
        
        .project-title { margin-bottom: 1.5rem; }
        
        /* Description and Tech Spacing */
        .project-description { 
          margin-bottom: 2rem; 
          padding-left: 1rem; 
          font-size: 0.95rem;
        }
        
        @media (min-width: 768px) {
          .project-description { font-size: 1.125rem; padding-left: 1.5rem; }
        }

        .tech-stack-grid { gap: 1rem; margin-bottom: 2rem; }
        .tech-badge { padding: 0.2rem 0.5rem; gap: 1rem; }
        .tech-badge-gap { gap: 0.5rem; margin-top: 0.5rem; }
        .member-avatar { margin-left: -0.5rem; }
        contributor-list { margin-top: 0.5rem; }

        .action-links-container { gap: 1rem; }
        .live-btn { padding: 0.8rem 1.5rem; }
        @media (min-width: 768px) {
          .live-btn { padding: 1.25rem 2.5rem; }
        }

        .custom-glow { 
          top: 50%; 
          left: 25%; 
          transform: translate(-50%, -50%); 
          width: 300px; 
          height: 300px; 
          background: rgba(79, 70, 229, 0.08); 
          filter: blur(80px); 
        }
        .left-section-container { 
  padding-left: 4rem; /* Increased padding to clear the dots */
  padding-right: 1.5rem;
}

@media (min-width: 768px) {
  .left-section-container { 
    padding-left: 7rem; 
    padding-right: 4rem;
  }
}
        .right-section-container {
          --grid-color: rgba(255, 255, 255, 0.03);
          background-image: linear-gradient(to right, var(--grid-color) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-color) 1px, transparent 1px);
          background-size: 3rem 3rem;
        }
      `}</style>
    </div>
  );
}
