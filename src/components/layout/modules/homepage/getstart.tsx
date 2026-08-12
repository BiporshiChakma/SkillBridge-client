export default function Getstart() {
  const stats = [
    {
      value: "500k+",
      label: "Successful Students",
    },
    {
      value: "1M+",
      label: "Students Enrolled",
    },
    {
      value: "100+",
      label: "Expert Instructors",
    },
    {
      value: "20k+",
      label: "Global Job Placements",
    },
  ];

  return (
    <section className="px-4 py-16">
      <div className="relative mx-auto max-w-6xl  overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-900 via-teal-900 to-emerald-800 px-8 pt-10 pb-5 text-white shadow-2xl">
        
        {/* Background Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.25),transparent_70%)]" />

        {/* Decorative Circles */}
        <div className="absolute left-8 top-8 h-24 w-24 rounded-full border border-white/10" />
        <div className="absolute right-10 top-10 h-20 w-20 rounded-full border border-white/10" />
        <div className="absolute bottom-10 left-1/3 h-16 w-16 rounded-full border border-white/10" />
        <div className="absolute bottom-16 right-20 h-24 w-24 rounded-full border border-white/10" />

        <div className="relative z-10">
          {/* Heading */}
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-4xl font-bold leading-tight md:text-4xl">
              Ready To Start Learning and
              <br />
              Level Up Your Skills?
            </h2>

            <p className="mt-6 text-lg text-gray-200">
              Join thousands of learners transforming their careers with
              expert-led courses. Choose your path and start your journey
              today.
            </p>

            {/* Button */}
            <button className="group mt-8 inline-flex items-center gap-3 rounded-full bg-yellow-400 px-4 py-2 font-semibold text-slate-900 transition-all duration-300 hover:scale-105 hover:bg-yellow-300">
              Get Started

              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-900 text-white transition-transform duration-300 group-hover:translate-x-1">
                ↗
              </span>
            </button>
          </div>

          {/* Divider */}
          <div className="my-6 border-t border-white/15" />

          {/* Stats */}
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
            {stats.map((item, index) => (
              <div
                key={index}
                className="text-center md:border-r md:border-white/15 last:border-r-0"
              >
                <h3 className="text-4xl font-bold">{item.value}</h3>
                <p className="mt-2 text-lg text-gray-300">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}