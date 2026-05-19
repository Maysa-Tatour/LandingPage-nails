import { FaPaintBrush, FaHandSparkles, FaSpa } from "react-icons/fa";
const services=[
    {title:"Nail Art" , icon:FaPaintBrush , desc:"Creative and modern designs"},
    {title:"Manicure" , icon: FaHandSparkles, desc:"High quality finishes"},
     { title: "Polish", icon: FaSpa , desc: "High quality finishes" },
];

export default function Services(){
    return(
        <section id="services" className="py-16 px-6  bg-linear-to-b from-purple-50 to-white">
            <h2 className="text-3xl font-bold text-center mb-10" style={{ fontFamily: "Playfair Display, serif" }}>Our Services</h2>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {services.map((s,i) =>  {
                    const Icon = s.icon;
                 return (
                    <div key={i}
   className="bg-white text-center p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300  border border-purple-100 group" >

                       <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-purple-50 mb-5 group-hover:bg-purple-100 transition">
                        <Icon className="text-2xl text-purple-600 group-hover:scale-110 transition"></Icon>
                       </div>
                        <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                        
                        <p className="text-gray-600 text-sm">{s.desc}</p>
                        </div>
                 );
               })}
            </div>
        </section>
    )
}