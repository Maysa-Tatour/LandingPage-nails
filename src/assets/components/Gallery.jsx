 
 
 export default function Gallery (){
    return (
        <section id="gallery" className="py-16 px-6 bg-linear-to-t from-purple-50 to-white">
            <h2 className="text-3xl font-bold text-center mb-10 tracking-widest">Gallery</h2>
            <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1  gap-4 max-w-6xl mx-auto">
                {[...Array(6)].map((_,i)=>(
                    <div key={i} className="overflow-hidden rounded-xl group">
                    <img
                      
                      src={`/img/nail-${i+1}-${i+1}.png`}
                      className="w-full h-[200px] md:h-[250px] object-cover group-hover:scale-110 transition duration-400 "/>
                      </div>
                ))}
            </div>
        </section>
    )
 }