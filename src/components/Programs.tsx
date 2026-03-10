import { Dumbbell, Users, TrendingDown, Zap, Target } from 'lucide-react';

const programs = [
  {
    icon: Dumbbell,
    title: 'Personal Training',
    image: '/WhatsApp_Image_2026-01-12_at_2.42.23_PM_(1).jpeg',
    description: 'One-on-one coaching tailored to your goals',
  },
  {
    icon: Target,
    title: 'Strength Training',
    image: '/WhatsApp_Image_2026-01-12_at_2.42.24_PM.jpeg',
    description: 'Build muscle and increase power',
  },
  {
    icon: TrendingDown,
    title: 'Weight Loss Programs',
    image: '/WhatsApp_Image_2026-01-12_at_2.42.23_PM.jpeg',
    description: 'Effective fat loss and body transformation',
  },
  {
    icon: Users,
    title: 'Group Workouts',
    image: '/WhatsApp_Image_2026-01-12_at_2.42.24_PM.jpeg',
    description: 'Train together, achieve together',
  },
  {
    icon: Zap,
    title: 'Fitness Coaching',
    image: '/WhatsApp_Image_2026-01-12_at_2.42.23_PM_(1).jpeg',
    description: 'Comprehensive fitness guidance',
  },
];

export default function Programs() {
  return (
    <section id="programs" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4 text-gray-900">Training Programs</h2>
          <p className="text-xl text-gray-600">Choose the perfect program for your fitness journey</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>

                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="bg-gradient-to-r from-orange-500 to-red-600 w-14 h-14 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <program.icon size={28} />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{program.title}</h3>
                  <p className="text-gray-200">{program.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
