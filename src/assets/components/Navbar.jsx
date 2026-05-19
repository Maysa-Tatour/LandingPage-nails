import { useState } from "react";
import { FaBars , FaTimes} from "react-icons/fa";


export default function Navbar(){
     const[open,setOpen]= useState(false);
    return (
        <>
        <nav className="bg-linear-to-t from-purple-50 to-white shadow-sm py-4 px-6 sticky top-0 z-50 ">
            <div className="max-w-6xl mx-auto flex justify-between items-center">
                {/*Logo */}
                <h1 className="text-xl tracking-widest font-bold text-purple-600">
                    NailStudio
                </h1>
                {/* Desktop Links */}
                <ul className="hidden md:flex gap-6 text-gray-700 font-semibold text-lg" style={{ fontFamily: "Playfair Display, serif" }}>
                    <li className="hover:text-purple-600 cursor-pointer"><a href="#home">Home</a>
                    </li>
                    <li className="hover:text-purple-600 transition cursor-pointer"><a href="#services">Services</a></li>
                    <li className="hover:text-purple-600 transition cursor-pointer"><a href="#gallery">Gallery</a></li>
                    <li className="hover:text-purple-600 transition cursor-pointer"><a href="contact">Contact Us</a></li>
                </ul>
                {/*Button */}
                <button className=" hidden md:block bg-purple-600 text-white px-4 py-2 rounded-lg">
                    Book Now
                </button>
                {/* Mobile Button */}
                <button
                  className="md:hidden text-2xl"
                  onClick={()=>setOpen(true)} >
                   <FaBars />
                    </button> 

            </div>
                  
        </nav>
         {/* Overlay */}
                 {open && (
                    <div 
                    onClick={()=> setOpen(false)}
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"></div>
                 )}
               {/* Mobile Menu */}
             <div 
               className={`fixed top-0 right-0 h-full w-64 bg-white z-50 shadow-lg transform transition-transform duration-300 
                         ${open? "translate-x-0" : "translate-x-full"}`} 
            >
                <div className="flex justify-between items-center p-4 border-b">
                    <h2 className="font-bold text-purple-600">Menu</h2>
                    <button onClick={()=>setOpen(false)}>
                        <FaTimes />
                    </button>
                </div>
                <div className="flex flex-col gap-6 p-6 text-gray-700 font-medium ">
                       <a href="#home" onClick={()=> setOpen(false)} className="hover:text-purple-600">Home</a>
                       <a href="#services" onClick={()=> setOpen(false)} className="hover:text-purple-600">Services</a>
                       <a href="#gallery" onClick={()=> setOpen(false)} className="hover:text-purple-600">Gallery</a>
                       <a href="#contact" onClick={()=> setOpen(false)} className="hover:text-purple-600">Contact</a>
                       <button className="bg-purple-600 text-white px-4 py-2 rounded-lg mt-2">Book Now</button>
                    </div>    
               
                </div> 
                </>
    )
}