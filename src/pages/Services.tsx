import PhotoCarousel from "../components/PhotoCarousel";
import septic1 from "../assets/Septic1.png";
import septic2 from "../assets/Septic2.png";
import septic3 from "../assets/Septic3.png";

function Services () {
    return (
        <main>
            <h1>Services</h1>
            <PhotoCarousel
            images={[septic1, septic2, septic3]}
            alt="Residential excation work"
            />
        </main>
    )
}

export default Services;
