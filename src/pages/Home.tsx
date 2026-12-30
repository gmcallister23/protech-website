import { Link } from "react-router-dom";
import heroImage from "../assets/Generic Hero.png";
import serviceImage1 from "../assets/SepticInstall.png"
import serviceImage2 from "../assets/SitePrep.png"


function Home () {
    return (
        <main>
            {/* Hero Section */}
            <section  className= "relative h-[650px] flex items-center bg-cover bg-center text-white"
                        style={{backgroundImage: `url("${heroImage}")`}}>
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 "/>

                {/*Hero Content */}
               <div className="relative z-10 px-8 md:px-20 max-w-3xl">
                    <p className="text-amber-400 uppercase tracking-widest font-semibold">
                        Some content
                    </p>
                    <h1 className="text-5xl md:text-7xl font-extrabold mt-5">
                    ProTech
                       <br />
                       Something catchy
                   </h1>
                    <p>
                       Professional excavation and site work
                        Excellence you can build on
                    </p>
                </div> 
               
            </section> 
            <section className="py-16 px-6 md:px-20 bg-gray-100">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl font-bold text-gray-900 mb-3">
                        Our Services
                    </h2>
                    <p className="text-gray-600 mb-8">
                        Excellent excavation and site work you can build on.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Service One */}
                        <Link
                            to="/services"
                            className="group relative overflow-hidden rounded-lg"
                            >
                            <img
                                src={serviceImage1}
                                alt="ProTech septic services"
                                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors" />
                                <h3 className="absolute bottom-6 left-6 text-white text-2xl font-bold">
                                    Septic Systems
                                </h3>
                            </Link>
                    
                        {/*Service Two */}
                        <Link
                            to="/services"
                            className="group relative overflow-hidden rounded-lg"
                            >
                            <img
                                src={serviceImage2}
                                alt="ProTech site prep"
                                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors"/>
                                <h3 className="absolute bottom-6 left-6 text-white text-2xl font-bold">
                                    Site Prep
                                </h3>
                            </Link>
                    </div>
                </div>

            </section>
           
        </main>
    )
}

export default Home;

                
                // style={{
                //     height: '650px', 
                //     backgroundColor: 'red',
                // }}
                // >
                //     <h1>Height Test</h1> 
                // 
                {/*<h1>Image Test</h1>
            <img src={heroImage}
                    alt="ProTech excavation"
                    className="w-full max-h-[500px] object-cover"
                    /> */}