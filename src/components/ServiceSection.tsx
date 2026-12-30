import PhotoCarousel from "./PhotoCarousel";

type ServiceSectionProps = {
    title: string;
    description: string;
    images: string[];
    alt: string;
};

function ServiceSection({
    title,
    description,
    images,
    alt
}: ServiceSectionProps) {
    return (
        <section className="w-full">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {title}
            </h3>

            <p className="text-gray-600 mb-5">
                {description}
            </p>

            <PhotoCarousel
            images={images}
            alt={alt}
            />
        </section>
    )
}

export default ServiceSection;