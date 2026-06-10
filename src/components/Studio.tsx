import yellowUnderline from "../assets/Vector 5.svg";
import greenHighlight from "../assets/Rectangle 658.svg";
import redWindingLine from "../assets/Vector 2517.svg"; 
import meetingImg from "../assets/image 348.png"; 
import workingImg from "../assets/image 348 (1).png"; 

const Studio = () => {
  return (
    <main className="relative w-full min-h-screen bg-white text-black py-20 px-6 md:px-16 lg:px-32 overflow-hidden">
      
      {/* --- BACKGROUND GLOWS & LINES --- */}
      <div className="absolute top-[10%] left-[50%] -translate-x-1/2 w-64 h-64 md:w-96 md:h-96 bg-[#FF2020] blur-[100px] rounded-full z-0 pointer-events-none opacity-50"></div>
      
      <div className="absolute top-[20%] left-[10%] w-full h-full pointer-events-none opacity-80 hidden lg:block">
        <img src={redWindingLine} alt="Connecting line" className="w-full h-auto object-cover" />
      </div>

      {/* --- SECTION 1: TOP BLOCK --- */}
      {/* Changed md:flex-row to lg:flex-row to ensure images stay at the bottom on tablet screens */}
      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-16 max-w-7xl mx-auto">
        
        {/* Text Section (Top on mobile/tablet) */}
        <div className="w-full lg:w-1/2 flex flex-col items-start lg:pt-10">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.1] tracking-tight mb-6 lg:mb-8">
            <span className="relative inline-block z-10">
              Tomorrow
              <img src={yellowUnderline} alt="underline" className="absolute left-0 -bottom-1 lg:-bottom-4 w-[110%] h-auto -z-10 object-contain" />
            </span>{" "}
            should <br />
            be better than{" "}
            <span className="relative inline-block z-10 mt-2">
              today
              <img src={greenHighlight} alt="highlight" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] -z-10 object-contain" />
            </span>
          </h2>

          <div className="relative lg:pl-10 max-w-md">
            <p className="text-gray-800 text-sm md:text-base font-['Satoshi',sans-serif] font-black leading-relaxed relative z-10">
              We are a team of strategists, designers, communicators, and researchers. Together, we believe that progress only happens when you refuse to play things safe.
            </p>
          </div>

          <button className="mt-8 lg:mt-10 flex items-center gap-4 text-sm font-medium hover:opacity-70 transition-opacity cursor-pointer">
            Read more 
            <div className="relative w-12 lg:w-16 h-px bg-black">
              <span className="absolute -right-1 -top-2.25 lg:-top-2.75 text-[10px] lg:text-[12px]">▶</span>
            </div>
          </button>
        </div>

        {/* Image Section (Forced to bottom via flex-col on mobile/tablet) */}
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end relative mt-8 lg:mt-0">
          <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 shrink-0 z-10">
            <div className="absolute -right-2 -top-4 lg:-right-4 lg:-top-8 w-20 h-20 lg:w-32 lg:h-32 bg-[#FF7373] rotate-12 -z-10"></div>
            <img src={meetingImg} alt="Team Meeting" className="w-full h-full object-cover rounded-full shadow-lg border-4 border-white" />
          </div>
        </div>

      </div>


      {/* --- SECTION 2: BOTTOM BLOCK --- */}
      {/* flex-col-reverse forces the text to the top and image to the bottom on mobile/tablet screens */}
      <div className="relative z-10 flex flex-col-reverse lg:flex-row items-center justify-between gap-16 max-w-7xl mx-auto mt-24 lg:mt-40">
        
        {/* Image Section (Forced to bottom via flex-col-reverse on mobile/tablet) */}
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-start relative mt-16 lg:mt-0">
          <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 shrink-0 z-10">
            <div className="absolute -left-6 lg:-left-12 top-6 lg:top-10 w-16 h-16 lg:w-28 lg:h-28 bg-[#FF7373] [clip-path:polygon(50%_0%,0%_100%,100%_100%)] -rotate-12 -z-10"></div>
            <div className="absolute left-1/2 -bottom-8 lg:-bottom-16 w-20 h-20 lg:w-32 lg:h-32 bg-[#FF7373] [clip-path:polygon(50%_0%,0%_100%,100%_100%)] rotate-12 -z-10"></div>
            <img src={workingImg} alt="Working on laptops" className="w-full h-full object-cover rounded-full shadow-lg border-4 border-white" />
          </div>
        </div>

        {/* Text Section (Top on mobile/tablet) */}
        <div className="w-full lg:w-1/2 flex flex-col items-start lg:pl-16">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.1] tracking-tight mb-6 lg:mb-8">
            <span className="relative inline-block z-10">
              See
              <img src={greenHighlight} alt="highlight" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[130%] h-[120%] -z-10 object-contain" />
            </span>{" "}
            how we can <br />
            help you{" "}
            <span className="relative inline-block z-10 mt-2">
              progress
              <img src={yellowUnderline} alt="underline" className="absolute left-0 -bottom-1 lg:-bottom-4 w-[110%] h-auto -z-10 object-contain" />
            </span>
          </h2>

          <div className="relative lg:pl-10 max-w-md mt-2 lg:mt-4">
            <p className="text-gray-800 text-sm md:text-base font-['Satoshi',sans-serif] font-black  leading-relaxed relative z-10">
              We add a layer of fearless insights and action that allows change makers to accelerate their progress in areas such as brand, design, digital systems and social research.
            </p>
          </div>

          <button className="mt-8 lg:mt-10 flex items-center gap-4 text-sm font-medium hover:opacity-70 transition-opacity cursor-pointer">
            Read more 
            <div className="relative w-12 lg:w-16 h-px bg-black">
              <span className="absolute -right-1 -top-2.25 lg:-top-2.75 text-[10px] lg:text-[12px]">▶</span>
            </div>
          </button>
        </div>

      </div>

    </main>
  );
};

export default Studio;