import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Daily Pass',
    description: 'Flexible access for quick workouts',
    features: [
      'Full gym access',
      'Cardio equipment',
      'Weight training area',
      'Locker facilities',
    ],
  },
  {
    name: 'Monthly Membership',
    description: 'Full access to gym facilities and equipment',
    features: [
      'Unlimited gym access',
      'All equipment included',
      'Group classes',
      'Shower facilities',
      'Nutrition guidance',
      'Member app access',
    ],
    popular: true,
  },
  {
    name: 'Personal Training',
    description: 'Private coaching sessions with expert trainers',
    features: [
      'Dedicated personal trainer',
      'Custom workout plans',
      'Nutrition planning',
      'Progress tracking',
      'Priority booking',
      'Full gym access',
    ],
  },
];

export default function Membership() {
  return (
    <section id="membership" className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">Membership Plans</h2>
          <p className="text-xl text-gray-300">Choose the plan that fits your lifestyle</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-3xl p-8 ${
                plan.popular
                  ? 'bg-gradient-to-br from-orange-500 to-red-600 transform scale-105 shadow-2xl'
                  : 'bg-white/5 backdrop-blur-sm hover:bg-white/10'
              } transition-all duration-300 hover:transform hover:scale-105`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-black px-6 py-2 rounded-full text-sm font-bold">
                  MOST POPULAR
                </div>
              )}

              <h3 className="text-3xl font-bold mb-3">{plan.name}</h3>
              <p className={`mb-8 ${plan.popular ? 'text-white/90' : 'text-gray-400'}`}>
                {plan.description}
              </p>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check
                      size={20}
                      className={`flex-shrink-0 mt-1 ${
                        plan.popular ? 'text-white' : 'text-orange-500'
                      }`}
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="https://wa.me/971561026830?text=Hi%2C%20I%20want%20to%20know%20more%20about%20the%20membership%20plans"
                target="_blank"
                rel="noopener noreferrer"
                className={`block w-full text-center py-4 rounded-full font-semibold transition-all duration-300 ${
                  plan.popular
                    ? 'bg-white text-orange-600 hover:bg-gray-100'
                    : 'bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700'
                }`}
              >
                Join Now on WhatsApp
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
