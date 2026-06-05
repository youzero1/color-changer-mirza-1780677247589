type Stat = {
  value: string;
  label: string;
};

const stats: Stat[] = [
  { value: '50K+', label: 'Active Users' },
  { value: '99.9%', label: 'Uptime' },
  { value: '120+', label: 'Countries' },
  { value: '4.9★', label: 'Average Rating' },
];

export default function StatsSection() {
  return (
    <section className="bg-red-700 py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-4xl font-extrabold text-white mb-1">{stat.value}</p>
              <p className="text-red-200 text-sm font-medium uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
