import { Zap, Shield, Layers, BarChart2, Globe, Lock } from 'lucide-react';
import clsx from 'clsx';

type Feature = {
  icon: React.ElementType;
  title: string;
  description: string;
  highlight?: boolean;
};

const features: Feature[] = [
  {
    icon: Zap,
    title: 'Blazing Fast',
    description: 'Optimized for performance, delivering lightning-quick load times and smooth interactions.',
    highlight: true,
  },
  {
    icon: Shield,
    title: 'Secure by Design',
    description: 'Built with security in mind — your data stays safe and private, always.',
  },
  {
    icon: Layers,
    title: 'Modular Architecture',
    description: 'Scalable, component-based structure that grows with your needs.',
  },
  {
    icon: BarChart2,
    title: 'Rich Analytics',
    description: 'Gain meaningful insights with beautiful, real-time dashboards.',
    highlight: true,
  },
  {
    icon: Globe,
    title: 'Global Ready',
    description: 'Multi-language support and global CDN delivery for worldwide reach.',
  },
  {
    icon: Lock,
    title: 'Access Control',
    description: 'Fine-grained permissions so the right people see the right content.',
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-red-700 mb-3">Everything You Need</h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Powerful features wrapped in a stunning red experience.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className={clsx(
                'rounded-2xl p-7 border transition-all hover:shadow-lg',
                feature.highlight
                  ? 'bg-red-600 text-white border-red-500'
                  : 'bg-red-50 border-red-100 text-gray-700'
              )}
            >
              <div
                className={clsx(
                  'inline-flex p-3 rounded-xl mb-4',
                  feature.highlight ? 'bg-red-500' : 'bg-red-100'
                )}
              >
                <feature.icon
                  className={clsx(
                    'w-6 h-6',
                    feature.highlight ? 'text-white' : 'text-red-600'
                  )}
                />
              </div>
              <h3
                className={clsx(
                  'text-lg font-semibold mb-2',
                  feature.highlight ? 'text-white' : 'text-red-800'
                )}
              >
                {feature.title}
              </h3>
              <p
                className={clsx(
                  'text-sm leading-relaxed',
                  feature.highlight ? 'text-red-100' : 'text-gray-500'
                )}
              >
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
