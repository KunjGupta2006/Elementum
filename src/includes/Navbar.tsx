import "./Navbar.css";
import { FaGripLines } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full h-24 flex items-center justify-between px-8 md:px-16 lg:px-32 bg-white z-1000">
      <div className="elementum-logo text-[28px] leading-11.5 text-black">
        <a href="#home">Elementum</a>
      </div>

      <ul className="pages-font hidden md:flex items-center space-x-8 text-lg font-black">
        <li><a href="#home" className="hover:text-gray-500 transition-colors">Home</a></li>
        <li><a href="#studio" className="hover:text-gray-500 transition-colors">Studio</a></li>
        <li><a href="#services" className="hover:text-gray-500 transition-colors">Services</a></li>
        <li><a href="#reviews" className="hover:text-gray-500 transition-colors">Reviews</a></li>
        <li><a href="#FAQ's" className="hover:text-gray-500 transition-colors">FAQ's</a></li>
      </ul>

      <div className="cursor-pointer opacity-65 hover:text-gray-600 transition-colors">
        <FaGripLines className="w-8 h-8" /> 
      </div>
    </nav>
  );
};

export default Navbar;