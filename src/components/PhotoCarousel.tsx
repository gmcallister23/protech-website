import { useEffect, useState } from "react";

type PhotoCarouselProps = {
    images: string [];
    alt: string;
};

function PhotoCarousel({ images, alt }: PhotoCarouselProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    useEffect(() => {
        setCurrentIndex(0);
    }, [images]);
    const showPrevious = () => {
        setCurrentIndex((prevIndex) => 
            prevIndex === 0 ? images.length - 1 : prevIndex - 1
        );
    };
    const showNext = () => {
        setCurrentIndex((prevIndex) => 
            prevIndex === images.length - 1 ? 0 : prevIndex + 1
        );
    };

if (images.length === 0) {
    return (
        <div className="w-full h-72 bg-gray-200 rounded-lg flex items-center justify-center">
            <p className="text-gray-500">No images available</p>
        </div>
    );
}
    return (
        <div className="relative w-full">
            {/* Main Image */}
            <img
            src={images[currentIndex]}
            alt={alt}
            className="w-full h-72 object-cover rounded-lg"
            />

            {/* Previous Button */}
            <button 
            onClick={showPrevious}
            className="absolute left-3 top-1/2 -translate-y-1/2
                        bg-black/50 text-white p-2 rounded-full
                        hover:bg-black/75 transition-colors"
            aria-label="Previous Image"
            >
                &#10094;
            </button>       

            {/* Next Button */}
            <button
            onClick={showNext}
            className="absolute right-3 top-1/2 -translate-y-1/2
                        bg-black/50 text-white p-2 rounded-full
                        hover:bg-black/75 transition-colors"
            aria-label="Next Image"
            >
                &#10095;
            </button>

            {/* Navigation Dots */}
            <div className="flex justify-center gap-2 mt-4">
                {images.map((_, index) => (
                    <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-2.5 w-2.5 rounded-full transition-colors 
                    ${ currentIndex === index
                     ? "bg-amber-500"
                     : "bg-gray-300 hover:bg-gray-400"}`}
                     aria-label={`Go to image ${index + 1}`}
                     aria-current={currentIndex === index ? "true" : undefined}
                    />
                ))}
            </div>
        </div>
    )
}

export default PhotoCarousel;
