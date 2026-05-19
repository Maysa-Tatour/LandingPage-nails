

export default function Hero(){
    return (
        <section className="bg-gray-50 py-16 px-6">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-5 items-center">
                {/*Left */}
                <div>
                    <h1 style={{ fontFamily: "Playfair Display, serif" }} className="text-4xl font-bold text-gray-800 leading-tight">
                        Elegant Nails That Make <br/> You Feel Confident  
                    </h1>
                    <p className="mt-4 text-gray-600 text-xl max-w-[400px] leading-relaxed font-semibold tracking-wider">
                        Discover modern nail art styles crafted with creativity and care.
                    </p>
                   <div className="mt-6 flex gap-4">
                    <button className="bg-purple-600 text-white px-6 py-2 rounded-lg">
                        Book Now
                    </button>
                    <button className="border border-gray-300 px-6 py-2 rounded-lg outline-1 hover:bg-purple-100">
                        View Work
                    </button>
                    </div> 
                </div>
              {/*Right-Images */}
              <div className="relative hidden md:block h-[400px] w-full ">
                <img src="/img/nail-1.jpg" className="rounded-xl absolute top-0 right-0 w-[120px] h-[120px] sm:w-[150px] sm:h-[150px] md:w-[180px] md:h-[180px] w-full object-cover shadow-lg " alt="nail-1"/ >
                 <img src="/img/nail-2.jpg" className="rounded-xl absolute top-10 right-24 sm:right-32 md:right-40 w-[120px] h-[120px] sm:w-[150px] sm:h-[150px] md:w-[180px] md:h-[180px] object-cover shadow-lg z-10" alt="nail-2"/ >
                  <img src="/img/nail-3.jpg" className="rounded-xl absolute bottom-0 right-0 w-[120px] h-[120px] sm:w-[150px] sm:h-[150px] md:w-[180px] md:h-[180px] object-cover shadow-lg " alt="nail-3"/ >
                   <img src="/img/nail-4.jpg" className="rounded-xl absolute bottom-5 right-32  w-[120px] h-[120px] sm:w-[150px] sm:h-[150px] md:w-[180px] md:h-[180px] object-cover shadow-lg ' " alt="nail-4"/ >
                </div>
                {/*Responsive -image tablet and mobiles */}  
                <div className="grid grid-cols-2 gap-3 md:hidden">
                    <img src="/img/nail-1.jpg" className="rounded-xl w-full h-32 object-cover" />
                    <img src="/img/nail-2.jpg" className="rounded-xl w-full h-32 object-cover" />
                    <img src="/img/nail-3.jpg" className="rounded-xl w-full h-32 object-cover" />
                    <img src="/img/nail-4.jpg" className="rounded-xl w-full h-32 object-cover" />
                </div>
            </div>
        </section>
    )
}