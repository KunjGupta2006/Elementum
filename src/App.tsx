import './App.css'
import Contact from './components/Contact.tsx'
import Hero from './components/Hero.tsx'
import Offerings from './components/Offerings.tsx';
import Review from './components/Review.tsx';
import Studio from './components/Studio.tsx';
import Navbar from './includes/Navbar.tsx'


function App() {
  return (
    <div className="w-full overflow-x-hidden scroll-smooth pt-24">
      <Navbar/>
      <div id="home"><Hero/></div>
      <div id="studio"><Studio/></div>
      <div id="services"><Offerings/></div>
      <div id="reviews"><Review/></div>
      <div id="contact"><Contact/></div>
    </div>
  )
}

export default App;