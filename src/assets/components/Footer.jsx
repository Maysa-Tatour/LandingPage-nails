  import { Phone, Mail,MapPinned } from "lucide-react";
  import { FaFacebookF, FaInstagram,FaYoutube } from "react-icons/fa";

  export default function Footer(){

    return (
        <footer className="bg-gray-900 text-gray-300 pt-14 pb-8 px-6">
            <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2  md:grid-cols-4 gap-10">
                {/* Brand */}
                <div>
                    <h3 className="text-xl font-bold text-white mb-3">NailStudio</h3>
                    <p className=" max-w-[200px] text-sm">
                        Elegant nail designs crafted with care and creativity.
                    </p>

            </div>
            {/*Links */}
            <div>
                <h4 className="text-white font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2">
                    <li><a href="#home" className="hover:text-white transition">Home</a></li>
                     <li><a href="#services" className="hover:text-white transition">Services</a></li>
                      <li><a href="#gallery" className="hover:text-white transition">Gallery</a></li>
                       <li><a href="#contact" className="hover:text-white transition">Contact-Us</a></li>
                </ul>
            </div>
            {/*Contact */}
            <div>
                <h4 className="text-white font-semibold mb-4">Contact</h4>
                <div className="space-y-3 text-sm">
                <p className=" flex items-center gap-2"><MapPinned className="text-purple-600"/>Amman</p>
                <p className="flex items-center gap-2"><Phone className="text-purple-600" />+962 8 1234 5678</p>
                <p className="flex items-flex gap-2"><Mail className="text-purple-600 " />Nailstudio@email.com</p>
                </div>
            </div>
            {/* Social */}
            <div>
                <h4 className="text-white font-semibold mb-4">Follow Us</h4>
                <div className="flex gap-4 text-lg">
                    <span className="hover:text-white cursor-pointer transition"><FaFacebookF className="text-purple-600"/></span>
                    <span className="hover:text-white cursor-pointer transition"><FaInstagram className="text-purple-600"/></span>
                    <span className="hover:text-white cursor-pointer transition"><FaYoutube className="text-purple-600" /></span>
                </div>
            </div>
            </div>
        </footer>
    )
  }
