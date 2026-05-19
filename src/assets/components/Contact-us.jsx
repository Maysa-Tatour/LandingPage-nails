  import { Phone, Mail,MapPinned } from "lucide-react";

  export default function Contact(){
    return (
        <section id="#contact" className="bg-gray-50 py-20 px-6">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
                {/*Left */}
                <div>
                    <h2 className="text-3xl font-bold text-gray-800 mb-4 flex items-center gap-3"  style={{ fontFamily: "Playfair Display, serif" }}>
                        Get in Touch<Mail className="w-7 h-7 text-purple-500" />
                    </h2>
                    <p className="text-gray-700 mb-6 text-lg"  style={{ fontFamily: "Playfair Display, serif" }}>
                        We'd love to haer from you. Book your appointment or ask us anything
                    </p>
                    <div className="space-y-3 text-gray-70"  style={{ fontFamily: "Playfair Display, serif" }}>
                        <p className="flex gap-2"><MapPinned className="text-purple-600"/>Amman,Jordan</p>
                        <p className="flex gap-2"><Phone className="text-purple-600" />+962 8 123 5678</p>
                        <p className="flex gap-2"><Mail className="text-purple-600"/>Nailstudio@gmail.com</p>
                    </div>
                </div>
                {/*Right - form */}
                <form className="bg-white p-6 rounded-2xl shadow-md space-y-4">
                    <input type="text" 
                         placeholder="Your Name"
                         className="w-full border border-gray-200 p-3 rounded-lg focus:outline-none focus:ring-purple-300"
                     />
                    <input
                     type="email"
                     placeholder="Your Email"
                     className="w-full border border-gray-200 p-3 rounded-lg focus:outline-none focus:ring-purple-600 " />
                     <textarea
                      placeholder="Your Message"
                        className="w-full border border-gray-200 p-3 rounded-xl h-32 focus:outline-none  focus:ring-purple-300" >
                        
                      </textarea>
                    <button className="w-full bg-purple-600 text-white py-3 rounded-xl hover:bg-purple-700 transition shadow-md">
                        Send Message
                        </button>  

                </form>
            </div>
        </section>
    )
  }


