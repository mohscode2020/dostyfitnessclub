import { Instagram, Youtube, Music, Share2 } from 'lucide-react';

const socialLinks = [
  {
    name: 'Instagram',
    icon: Instagram,
    url: 'https://www.instagram.com/dostyjkgh',
    color: 'from-purple-600 to-pink-600',
  },
  {
    name: 'TikTok',
    icon: Music,
    url: 'https://www.tiktok.com/@dostyofnature',
    color: 'from-black to-gray-800',
  },
  {
    name: 'YouTube',
    icon: Youtube,
    url: 'https://www.youtube.com/@ElishaAffedie',
    color: 'from-red-600 to-red-700',
  },
  {
    name: 'Pinterest',
    icon: Share2,
    url: 'https://www.pinterest.com/elishaaffedie',
    color: 'from-red-500 to-red-600',
  },
];

export default function SocialMedia() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">Follow Dosty Fitness</h2>
          <p className="text-xl text-gray-300">
            Stay connected for workouts, fitness tips, training videos, and motivation
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 transform hover:scale-110"
            >
              <div className="aspect-square flex flex-col items-center justify-center p-8 relative z-10">
                <div className={`bg-gradient-to-br ${social.color} w-20 h-20 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <social.icon size={40} className="text-white" />
                </div>
                <span className="font-semibold text-lg">{social.name}</span>
              </div>
              <div className={`absolute inset-0 bg-gradient-to-br ${social.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}></div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
