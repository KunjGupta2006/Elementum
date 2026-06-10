import { motion } from "framer-motion";

// --- Asset Imports ---
import vector5 from "../assets/Vector 5.svg";
import vector2510 from "../assets/Vector 2510.svg";
import vector2511 from "../assets/Vector 2511.svg";
import rectangle658 from "../assets/Rectangle 658.svg";
import rectangle657 from "../assets/Rectangle 657.svg";
import ellipse from "../assets/Ellipse 736.svg";
import ImageEllipse from "./ImageEllipse";

// Avatar URLs
import url1 from "../assets/Ellipse 255.png";
import url2 from "../assets/Ellipse 258.png";
import url3 from "../assets/Ellipse 260.png";
import url4 from "../assets/Ellipse 262.png";

const Hero = () => {
  const bottomImages = [url1, url2, url3, url4, url1, url2, url3, url4];

  return (
    <main className="relative w-full min-h-screen -mt-20 flex flex-col justify-between overflow-hidden bg-white pt-24 lg:pt-32">
      
      {/* --- BACKGROUND DECORATIONS --- */}
      <div className="absolute left-0 top-1/3 -translate-y-1/2 flex p-2 z-0 opacity-40 lg:opacity-100">
          <img src={vector2510} alt="Decorative Vector 1" className="h-48 lg:h-72 w-10 lg:w-16 object-contain" />
          <img src={vector2511} alt="Decorative Vector 2" className="h-48 lg:h-72 w-10 lg:w-16 object-contain"/>
      </div>

      <motion.div
          className="absolute right-4 lg:right-24 top-1/4 -translate-y-1/3 z-0"
          animate={{ x: [10, -12, 0], y: [10, -12, 10] }}
          transition={{ duration: 4, repeat: Infinity, ease: "circInOut", delay: 0.5 }}
      >
          <img src={ellipse} alt="Decorative Ellipse" className="w-16 h-16 lg:w-32 lg:h-32 object-contain opacity-50 lg:opacity-100" />
      </motion.div>

      {/* --- MAIN CENTERED CONTENT --- */}
      <div className="relative z-10 flex flex-col items-center justify-center grow gap-4 text-4xl sm:text-xl md:text-6xl font-medium text-center px-4 w-full max-w-5xl mx-auto mb-16">
          
          <p>
              The <span className="relative inline-block z-10">
                  thinkers
                  <img src={vector5} alt="Inline Vector" className="absolute left-1/2 -bottom-2 md:-bottom-6 -translate-x-1/2 w-[110%] h-auto -z-10 object-contain" />
              </span> and
          </p>
          
          <p>
              doers were cha<span className="relative inline-block z-10">
                  nging
                  <img src={rectangle657} alt="highlight text-1" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] -z-10 object-contain" />
              </span>
          </p>
          
          <p>
              the <span className="relative inline-block z-10 whitespace-nowrap">
                  status
                  <img src={rectangle658} alt="highlight text-2" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[125%] -z-10 object-contain" />
              </span> Quo with
          </p>

          <p className="mt-6 md:mt-8 text-base sm:text-lg md:text-xl font-['Satoshi',sans-serif] font-black max-w-3xl leading-relaxed">
            We are a team of strategists, designers, communicators, and researchers. Together,
            we believe that progress only happens when you refuse to play things safe.
          </p>

      </div>

      {/* --- ZIGZAG BOTTOM AVATARS --- */}

      <div className="relative w-full flex justify-between mb-8 px-2 md:px-8 z-20 overflow-x-auto pt-8 pb-12 scrollbar-none shrink-0">
        {bottomImages.map((url, idx) => (
          <div 
            key={idx}
            className={`shrink-0 ${idx % 2 === 1 ? '-translate-y-2 md:-translate-y-6' : 'translate-y-4 md:translate-y-10'}`}
          >
            <motion.div
              className="relative w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 overflow-visible border-2 md:border-4 border-white rounded-full"
              animate={{ y: [0, -12, 0] }} 
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: idx * 0.2 }}
            >
              {ImageEllipse(url)}
            </motion.div>
          </div>
        ))}
      </div>

    </main>
  )
}

export default Hero;