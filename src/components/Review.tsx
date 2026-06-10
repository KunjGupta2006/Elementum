// --- Asset Imports ---
import ImageEllipse from "./ImageEllipse";
import greenHighlight from "../assets/Rectangle 658.svg"; 
import YellowUnderline from "../assets/Vector 5.svg"; 

// Avatar URLs
import url1 from "../assets/Ellipse 262.png"; 
import url2 from "../assets/Ellipse 267.png"; 
import url3 from "../assets/Ellipse 268.png"; 
import url4 from "../assets/Ellipse 269.png"; 
import url5 from "../assets/Ellipse 255.png"; 
import url6 from "../assets/Ellipse 258.png"; 
import url7 from "../assets/Ellipse 260.png"; 
import url8 from "../assets/Ellipse 262.png"; 

const Review = () => {
  return (
    <main className="relative w-full min-h-screen bg-white text-black py-20 md:py-24 overflow-hidden flex flex-col items-center justify-center">
      
      {/* --- BACKGROUND AVATARS --- */}
      {/* CRITICAL: hidden lg:block is used on all background avatars. 
          Mobile and tablet screens do not have enough horizontal space for these without overlapping the text,
          so they are strictly hidden on smaller devices to keep the review distraction-free. */}
          
      {/* Left Cluster */}
      <div className="hidden lg:block absolute left-[8%] top-[15%] w-20 xl:w-24 h-20 xl:h-24 shadow-lg rounded-full">{ImageEllipse(url1)}</div>
      <div className="hidden lg:block absolute left-[5%] top-[35%] w-10 xl:w-12 h-10 xl:h-12 shadow-sm rounded-full">{ImageEllipse(url2)}</div>
      <div className="hidden lg:block absolute left-[12%] top-[45%] w-24 xl:w-32 h-24 xl:h-32 shadow-xl rounded-full z-50">{ImageEllipse(url3)}</div>
      <div className="hidden lg:block absolute left-[4%] bottom-[20%] w-16 xl:w-20 h-16 xl:h-20 shadow-md rounded-full z-50">{ImageEllipse(url4)}</div>

      {/* Right Cluster */}
      <div className="hidden lg:block absolute right-[15%] top-[12%] w-16 xl:w-20 h-16 xl:h-20 shadow-md rounded-full">{ImageEllipse(url5)}</div>
      <div className="hidden lg:block absolute right-[5%] top-[10%] w-20 xl:w-28 h-20 xl:h-28 shadow-lg rounded-full">{ImageEllipse(url6)}</div>
      <div className="hidden lg:block absolute right-[12%] top-[38%] w-12 xl:w-16 h-12 xl:h-16 shadow-sm rounded-full z-50">{ImageEllipse(url7)}</div>
      <div className="hidden lg:block absolute right-[5%] bottom-[15%] w-32 xl:w-40 h-32 xl:h-40 shadow-2xl rounded-full z-50">{ImageEllipse(url8)}</div>


      {/* --- FOREGROUND CONTENT --- */}
      <div className="relative z-20 flex flex-col items-center max-w-4xl mx-auto px-4 md:px-6">
        
        {/* Header Text */}
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-medium text-center leading-[1.2] tracking-tight mb-12 md:mb-16">
          <span className="relative inline-block z-10">
            What
            <img 
              src={greenHighlight} 
              alt="highlight" 
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[120%] -z-10 object-contain" 
            />
          </span>{" "}
          our customer <br className="hidden sm:block"/>
          says{" "}
          <span className="relative inline-block z-10 mt-2 sm:mt-0">
            About Us
            <img 
              src={YellowUnderline} 
              alt="underline" 
              className="absolute left-0 -bottom-2 md:-bottom-5 w-[110%] h-auto -z-10 object-contain" 
            />
          </span>
        </h2>

        {/* Testimonial Box */}
        <div className="relative bg-[#F3F9F5] rounded-3xl md:rounded-[40px] px-6 sm:px-12 md:px-24 py-12 md:py-16 text-center shadow-sm w-full border border-gray-100">
          
          {/* Top Left Quote Mark */}
          <span className="absolute top-2 left-4 md:top-6 md:left-12 text-6xl md:text-8xl text-gray-300 font-serif leading-none opacity-40">
            “
          </span>
          
          {/* Main Quote */}
          <p className="relative z-10 text-base sm:text-lg lg:text-2xl font-['Satoshi',sans-serif] font-black text-gray-800 leading-relaxed">
            Elementum delivered the site within the timeline as they requested. In the end, the client found a 50% increase in traffic within days since its launch. They also had an impressive ability to use technologies that the company hasn't used, which have also proved to be easy to use and reliable.
          </p>

          {/* Bottom Right Quote Mark (Rotated 180 degrees) */}
          <span className="absolute bottom-2.5 right-4 md:bottom-2 md:right-12 text-6xl md:text-8xl text-gray-300 font-serif leading-none opacity-40 rotate-180">
            “
          </span>
          
        </div>

      </div>

    </main>
  );
};

export default Review;