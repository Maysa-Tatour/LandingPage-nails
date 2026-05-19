import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Gallery from "../components/Gallery";
import Contact from "../components/Contact-us";
import Footer from "../components/Footer";
export default function Home(){
    return (
        <>
        <Navbar/>
        <Hero />
        <Services/>
        <Gallery />
        <Contact />
        <Footer />
        </>
    )
}