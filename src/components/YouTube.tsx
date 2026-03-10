import { Youtube } from 'lucide-react';

const youtubeVideos = [
  {
    id: 'ErvLKAB_CK8',
    title: 'Dosty Fitness Training',
    thumbnail: '/WhatsApp_Image_2026-01-12_at_2.42.23_PM.jpeg',
  },
];

export default function YouTube() {
  return (
    <section id="youtube" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Youtube className="w-12 h-12 text-red-600" />
            <h2 className="text-5xl font-bold text-gray-900">Training Videos</h2>
          </div>
          <p className="text-xl text-gray-600">Watch our workout sessions and training tips</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {youtubeVideos.map((video) => (
            <div
              key={video.id}
              className="group cursor-pointer"
              onClick={() => window.open(`https://youtube.com/shorts/${video.id}`, '_blank')}
            >
              <div className="relative overflow-hidden rounded-xl shadow-xl aspect-[9/16] bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${video.id}`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-red-600 transition-colors">
                  {video.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://www.youtube.com/@ElishaAffedie"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-red-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-red-700 transform hover:scale-105 transition-all duration-300 shadow-xl"
          >
            <Youtube size={24} />
            Visit Our YouTube Channel
          </a>
        </div>
      </div>
    </section>
  );
}
