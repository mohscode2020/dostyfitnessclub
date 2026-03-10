const galleryItems = [
  { type: 'image', src: '/WhatsApp_Image_2026-01-12_at_2.42.22_PM_(1).jpeg' },
  { type: 'image', src: '/WhatsApp_Image_2026-01-12_at_2.42.23_PM.jpeg' },
  { type: 'image', src: '/WhatsApp_Image_2026-01-12_at_2.42.23_PM_(1).jpeg' },
  { type: 'image', src: '/WhatsApp_Image_2026-01-12_at_2.42.24_PM.jpeg' },
  { type: 'video', src: '/WhatsApp_Video_2026-03-10_at_3.18.59_AM.mp4' },
  { type: 'image', src: '/WhatsApp_Image_2026-01-12_at_2.42.22_PM_(1).jpeg' },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4 text-gray-900">Our Facility</h2>
          <p className="text-xl text-gray-600">State-of-the-art equipment and inspiring training spaces</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-xl shadow-lg group cursor-pointer aspect-square"
            >
              {item.type === 'image' ? (
                <img
                  src={item.src}
                  alt={`Dosty Fitness ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              ) : (
                <video
                  src={item.src}
                  className="w-full h-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
