// --- Asset Imports ---
import squigglyLine from "../assets/Vector 2516.svg"; 
import greenHighlight from "../assets/Rectangle 658.svg"; 
import yellowUnderline from "../assets/Vector 5.svg"; 
import arrowIcon from "../assets/Arrow 4.svg"; 

const Offerings = () => {
  // Array format keeps the list structure clean and scalable
  const services = [
    {
      id: 1,
      desc: "Office of multiple interest content",
      title: "Colaborative & partnership", 
    },
    {
      id: 2,
      desc: "The hanger US Air force digital experimental",
      title: "We talk about our weight",
    },
    {
      id: 3,
      desc: "Delta faucet content, social, digital",
      title: "Piloting digital confidence",
    },
  ];

  return (
    <main className="w-full min-h-screen bg-white text-black py-20 px-6 md:px-16 lg:px-32 overflow-hidden flex flex-col justify-center">
      
      {/* --- HEADER SECTION --- */}
      <div className="relative w-full max-w-6xl mx-auto mb-16 md:mb-24 mt-10 md:mt-0">
        
        {/* Background Squiggly line: Hidden on mobile and tablet to prevent overlap issues */}
        <div className="absolute -top-10 right-0 lg:-right-20 z-0 hidden lg:block">
          <img src={squigglyLine} alt="Decorative line" className="w-100 xl:w-125 object-contain opacity-70" />
        </div>

        <h2 className="relative z-10 text-2xl md:text-3xl lg:text-[64px] leading-[1.1] font-medium tracking-tight">
          What we{" "}
          <span className="relative inline-block z-10">
            can
            {/* Green Highlight Pill */}
            <img 
              src={greenHighlight} 
              alt="Highlight" 
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[130%] h-[70%] -z-10 object-cover rounded-xl " 
            />
          </span>
          <br className="hidden sm:block" /> {/* Line break only triggers on screens larger than mobile */}
          
          <span className="relative inline-block z-10 mt-1 sm:mt-4 md:mt-0">
            offer
            {/* Yellow Hand-drawn Underline */}
            <img 
              src={yellowUnderline} 
              alt="Underline" 
              className="absolute left-0 -bottom-2 md:-bottom-4 w-[110%] -z-10 object-contain" 
            />
          </span>{" "}
          you!
        </h2>
      </div>

      {/* --- SERVICES LIST --- */}
      <div className="w-full max-w-6xl -mt-2 mx-auto border-t border-gray-300">
        {services.map((item) => (
          // 'group' utility allows triggering effects on child elements (like the arrow) when hovering the parent row
          <div 
            key={item.id} 
            className="group flex flex-col md:flex-row items-start md:items-center justify-between py-8 md:py-14 border-b border-gray-300 relative hover:bg-gray-50 transition-colors cursor-pointer"
          >
            
            {/* Context/Subtitle */}
            <div className="w-full md:w-1/4 pl-4 mb-3 md:mb-0 font-['Satoshi',sans-serif] font-black text-xs md:text-base text-gray-600 md:text-gray-800 pr-4">
              {item.desc}
            </div>

            {/* Main Title */}
            <div className="relative w-full md:w-1/2 flex items-center justify-start lg:justify-center">
              <h3 className="text-1xl sm:text-2xl lg:text-3xl font-medium text-left text-black relative z-10 transition-transform group-hover:scale-[1.02]">
                {item.title}
              </h3>
            </div>

            {/* Arrow Icon */}
            {/* Translates slightly to the right when the row (group) is hovered */}
            <div className="w-full md:w-auto flex justify-start md:justify-end mt-6 md:mt-0 opacity-50 md:opacity-100">
              <img 
                src={arrowIcon} 
                alt="Arrow right" 
                className="w-8 h-8 md:w-10 md:h-10 object-contain transform group-hover:translate-x-4 transition-transform duration-300" 
              />
            </div>

          </div>
        ))}
      </div>

    </main>
  );
};

export default Offerings;