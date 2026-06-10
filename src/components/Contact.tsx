import ellipse from "../assets/Ellipse 736.svg"
import vector2518 from "../assets/Vector 2518.svg"
import MagneticButton from "../includes/MagneticButton";

const Contact = () => {
  return (
    <main className="relative bg-[#D7EEDD] w-full min-h-screen flex flex-col justify-between overflow-hidden pb-4">
        
        {/* --- DECORATIVE BACKGROUND SIDE ELLIPSE --- */}
        <div className="absolute right-0 md:right-16 top-1/4 -translate-y-1/2 z-100 rotate-180 opacity-40 lg:opacity-100 hidden sm:block hover:rotate-190 hover:scale-125 transition-all transform duration-300">
           <MagneticButton>
            <img src={ellipse} alt="Decorative Ellipse" className="object-contain w-16 lg:w-32 h-auto" />
            </MagneticButton>
        </div>

        {/* --- TOP SECTION: NEWSLETTER --- */}
        <div className="relative z-10 flex flex-col items-center text-center w-full">
            
            {/* TOP VECTORS - Rendered in native flow at the very top edge with no top margins */} 
            <div className="flex items-center -mt-5 justify-center z-0 w-full bg-transparent">
                <img src={vector2518} alt="arrow left" className="w-16 h-20 md:w-20 md:h-24 lg:w-24 lg:h-32 object-contain" />
                <img src={vector2518} alt="arrow right" className="w-16 h-20 md:w-20 md:h-24 lg:w-24 lg:h-32 object-contain" />
            </div>

            {/* MAIN CONTENT BLOCK */}
            <div className="mt-2 md:mt-4 flex flex-col items-center px-4 w-full">
                {/* Heading */}
                <div className="text-4xl sm:text-5xl md:text-6xl lg:text-[72px] font-medium leading-[1.1] tracking-tight text-black">
                    <p>Subscribe to</p>
                    <p>our newsletter</p>
                </div>
                
                {/* Subtitle */}
                <div className="text-sm md:text-lg mt-4 font-['Satoshi',sans-serif] font-black text-gray-700 max-w-sm md:max-w-none">
                    <p>To make your stay special and even more memorable</p>
                </div>

                {/* Submit Action */}
                <MagneticButton><button className="mt-8 bg-black text-white px-8 py-3 rounded-full text-sm md:text-base font-medium hover:bg-gray-800 hover:scale-105 transition-all cursor-pointer shadow-lg shadow-black/10">
                    Subscribe Now
                </button>
                </MagneticButton>
            </div>
        </div>

        {/* --- BOTTOM SECTION: FOOTER DIRECTORY --- */}
        <div className="relative z-10 w-full px-6 md:px-12 font-['Satoshi',sans-serif] font-black lg:px-24 mt-20 lg:mt-auto pt-10">
            
            <hr className="border-t border-black/20 w-full mb-10 lg:mb-16" />

            <div className="grid justify-center  s:grid-cols-1 sm:grid-cols-2  lg:grid-cols-4 gap-10 lg:gap-12 text-left text-black">
                
                {/* Column 1 */}
                <div className="flex items-center flex-col gap-3 lg:gap-5">
                    <h3 className="text-lg lg:text-xl font-black mb-1 lg:mb-2 font-['Gerbil']">Company</h3>
                    <a href="#" className="text-xs lg:text-sm text-gray-700 hover:text-black transition-colors">Home</a>
                    <a href="#" className="text-xs lg:text-sm text-gray-700 hover:text-black transition-colors">Studio</a>
                    <a href="#" className="text-xs lg:text-sm text-gray-700 hover:text-black transition-colors">Service</a>
                    <a href="#" className="text-xs lg:text-sm text-gray-700 hover:text-black transition-colors">Blog</a>
                </div>

                {/* Column 2 */}
                <div className="flex items-center flex-col gap-3 lg:gap-5 ">
                    <h3 className="text-lg lg:text-xl font-black mb-1 lg:mb-2 font-['Gerbil']">Terms & Policies</h3>
                    <a href="#" className="text-xs lg:text-sm text-gray-700 hover:text-black transition-colors">Privacy Policy</a>
                    <a href="#" className="text-xs lg:text-sm text-gray-700 hover:text-black transition-colors">Terms & Conditions</a>
                    <a href="#" className="text-xs lg:text-sm text-gray-700 hover:text-black transition-colors">Explore</a>
                    <a href="#" className="text-xs lg:text-sm text-gray-700 hover:text-black transition-colors">Accesibility</a>
                </div>

                {/* Column 3 */}
                <div className="flex items-center flex-col gap-3 lg:gap-5">
                    <h3 className="text-lg lg:text-xl font-black mb-1 lg:mb-2 font-['Gerbil']">Follow Us</h3>
                    <a href="#" className="text-xs lg:text-sm text-gray-700 hover:text-black transition-colors">Instagram</a>
                    <a href="#" className="text-xs lg:text-sm text-gray-700 hover:text-black transition-colors">LinkedIn</a>
                    <a href="#" className="text-xs lg:text-sm text-gray-700 hover:text-black transition-colors">Youtube</a>
                    <a href="#" className="text-xs lg:text-sm text-gray-700 hover:text-black transition-colors">Twitter</a>
                </div>

                {/* Column 4 */}
                <div className="flex items-center flex-col gap-3 lg:gap-5">
                    <h3 className="text-lg lg:text-xl font-black mb-1 lg:mb-2 font-['Gerbil']">Contact</h3>
                    <p className="text-xs lg:text-sm text-gray-700 leading-relaxed">
                        1498w Fluton ste, STE<br/>
                        2D Chicgo, IL 63867.
                    </p>
                    <p className="text-xs lg:text-sm text-gray-700">(123) 456789000</p>
                    <a href="mailto:info@elementum.com" className="text-xs lg:text-sm text-gray-700 hover:text-black transition-colors">info@elementum.com</a>
                </div>

            </div>

            <div className="mt-12 lg:mt-16 text-center text-xs text-gray-500">
                <p>© 2026 Elementum. All rights reserved.</p>
            </div>
        </div>

    </main>
  )
}

export default Contact;