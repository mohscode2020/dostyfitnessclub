export default function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-600 rounded-3xl transform rotate-3 opacity-20"></div>
            <img
              src="/WhatsApp_Image_2026-01-12_at_2.42.22_PM_(1).jpeg"
              alt="Dosty Fitness Gym"
              className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover transform hover:scale-105 transition-transform duration-500"
            />
          </div>

          <div className="space-y-6">
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
              About Dosty Fitness
            </h2>
            <p className="text-lg text-gray-300 leading-relaxed">
              Dosty Fitness is a modern gym built for people who want to become stronger, healthier,
              and more confident. Our facility offers professional coaching, advanced training equipment,
              and a motivating environment for beginners and athletes.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              Located in the heart of Dubai, we provide a premium fitness experience with state-of-the-art
              facilities and expert trainers dedicated to helping you achieve your fitness goals.
            </p>
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-orange-500 mb-2">500+</div>
                <div className="text-gray-400">Active Members</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-orange-500 mb-2">15+</div>
                <div className="text-gray-400">Expert Trainers</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-orange-500 mb-2">24/7</div>
                <div className="text-gray-400">Access</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
