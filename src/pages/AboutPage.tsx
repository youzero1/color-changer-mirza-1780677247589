import { Heart, Users, Zap, Shield } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: 'Passion',
      description: 'We pour our hearts into everything we build, ensuring quality at every step.',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building together with our users to create products that truly matter.',
    },
    {
      icon: Zap,
      title: 'Speed',
      description: 'Fast, efficient, and reliable — we never compromise on performance.',
    },
    {
      icon: Shield,
      title: 'Trust',
      description: 'Your data and privacy are our top priority, always.',
    },
  ];

  return (
    <div className="py-16 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-red-700 mb-4">About Us</h1>
          <p className="text-xl text-red-400 max-w-2xl mx-auto">
            We're a passionate team dedicated to creating exceptional digital experiences powered by the color of energy and passion — red.
          </p>
        </div>

        {/* Story */}
        <div className="bg-white rounded-2xl shadow-lg border border-red-100 p-10 mb-14">
          <h2 className="text-3xl font-bold text-red-700 mb-4">Our Story</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Founded with a bold vision, we set out to build tools that ignite creativity and drive results. Red isn't just our color — it's our philosophy. Bold. Energetic. Unstoppable.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Over the years, we've grown into a team of dedicated professionals who believe that great design and powerful technology can change the world.
          </p>
        </div>

        {/* Values */}
        <h2 className="text-3xl font-bold text-red-700 text-center mb-10">Our Values</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {values.map((val) => (
            <div
              key={val.title}
              className="bg-white rounded-xl border border-red-100 shadow p-6 flex gap-4 items-start hover:shadow-md transition-shadow"
            >
              <div className="bg-red-100 p-3 rounded-lg">
                <val.icon className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-red-700 mb-1">{val.title}</h3>
                <p className="text-gray-500 text-sm">{val.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
