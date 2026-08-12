export default function CourseOverview() {
  const features = [
    "Frontend Development (React + Next.js)",
    "Backend APIs (Node + Express)",
    "Database Design (MongoDB / PostgreSQL)",
    "Authentication & Security",
    "Deployment (Vercel / AWS)",
    "Real-world Projects",
  ];

  const modules = [
    {
      title: "HTML & CSS Mastery",
      lessons: "18 Lessons",
    },
    {
      title: "JavaScript Deep Dive",
      lessons: "25 Lessons",
    },
    {
      title: "React Fundamentals",
      lessons: "22 Lessons",
    },
    {
      title: "Next.js Full Stack",
      lessons: "20 Lessons",
    },
    {
      title: "Backend Development",
      lessons: "28 Lessons",
    },
    {
      title: "Deployment & DevOps",
      lessons: "12 Lessons",
    },
  ];

  return (
    <div className="bg-gradient-to-b from-gray-50 via-white to-gray-100 text-gray-900 overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center">
        {/* Background Effects */}
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-indigo-400/20 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-purple-400/20 blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <div>
              <span className="inline-flex items-center rounded-full bg-indigo-100 px-4 py-2 text-sm font-medium text-indigo-700">
                🚀 New Full Stack Bootcamp 2026
              </span>

              <h1 className="mt-6 text-5xl md:text-7xl font-extrabold leading-tight">
                Become a{" "}
                <span className="text-indigo-600">
                  Full Stack Developer
                </span>{" "}
                in 6 Months
              </h1>

              <p className="mt-6 text-lg text-gray-600 max-w-xl">
                Master React, Next.js, Node.js, MongoDB and modern web
                technologies. Build production-ready projects and become
                job-ready with hands-on experience.
              </p>

              {/* Rating */}
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-2">
                  <span className="text-yellow-500 text-xl">
                    ⭐⭐⭐⭐⭐
                  </span>
                  <span className="font-semibold">4.9/5 Rating</span>
                </div>

                <div className="text-gray-600">
                  👨‍🎓 12,500+ Students
                </div>

                <div className="text-gray-600">
                  🎓 Certificate Included
                </div>
              </div>

              {/* Buttons */}
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <button className="rounded-2xl bg-indigo-600 px-8 py-4 text-white font-semibold shadow-xl hover:scale-105 transition">
                  Enroll Now
                </button>

                <button className="rounded-2xl border border-gray-300 bg-white px-8 py-4 font-semibold hover:bg-gray-50 transition">
                  View Curriculum
                </button>
              </div>
            </div>

            {/* Right Course Card */}
            <div>
              <div className="rounded-3xl bg-white p-8 shadow-2xl border">
                <div className="aspect-video rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center text-white text-6xl">
                  ▶
                </div>

                <div className="mt-6">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl font-bold text-indigo-600">
                      $99
                    </span>
                    <span className="text-xl text-gray-400 line-through">
                      $199
                    </span>
                    <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
                      50% OFF
                    </span>
                  </div>

                  <div className="mt-6 space-y-3 text-gray-600">
                    <p>✅ Lifetime Access</p>
                    <p>✅ 10+ Real Projects</p>
                    <p>✅ Certificate of Completion</p>
                    <p>✅ Career Support</p>
                    <p>✅ Community Access</p>
                  </div>

                  <button className="mt-6 w-full rounded-2xl bg-indigo-600 py-4 text-white font-bold hover:bg-indigo-700 transition">
                    Start Learning Today
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              ["25+", "Modules"],
              ["10+", "Projects"],
              ["6 Months", "Duration"],
              ["24/7", "Support"],
            ].map(([value, label], index) => (
              <div
                key={index}
                className="rounded-2xl bg-white p-6 shadow-md border text-center"
              >
                <h3 className="text-3xl font-bold text-indigo-600">
                  {value}
                </h3>
                <p className="mt-2 text-gray-500">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-indigo-600 font-semibold">
            WHY CHOOSE US
          </span>

          <h2 className="mt-4 text-4xl font-bold">
            Learn By Building Real Products
          </h2>

          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            This course is designed around real-world development
            workflows. You'll build e-commerce platforms, dashboards,
            authentication systems, REST APIs, and deploy them like a
            professional developer.
          </p>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center text-4xl font-bold mb-14">
            What You Will Master
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((item, index) => (
              <div
                key={index}
                className="rounded-2xl border bg-white p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-100 text-2xl">
                  ⚡
                </div>

                <h3 className="text-lg font-semibold">{item}</h3>

                <p className="mt-3 text-gray-600">
                  Comprehensive training with hands-on projects and
                  practical examples.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CURRICULUM */}
      <section className="bg-gray-50 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-4xl font-bold mb-14">
            Course Curriculum
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {modules.map((module, index) => (
              <div
                key={index}
                className="rounded-2xl bg-white p-6 border shadow-sm hover:shadow-lg transition"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-lg">
                    Module {index + 1}
                  </h3>

                  <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm text-indigo-600">
                    {module.lessons}
                  </span>
                </div>

                <p className="mt-4 text-gray-600">
                  {module.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INSTRUCTOR */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="rounded-3xl border bg-white p-10 shadow-xl">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400"
                alt="Instructor"
                className="h-36 w-36 rounded-full object-cover"
              />

              <div>
                <span className="text-indigo-600 font-semibold">
                  MEET YOUR INSTRUCTOR
                </span>

                <h2 className="mt-2 text-3xl font-bold">
                  John Anderson
                </h2>

                <p className="mt-4 text-gray-600 leading-relaxed">
                  Senior Full Stack Engineer with over 10 years of
                  industry experience. Helped thousands of students
                  launch successful careers in web development.
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm text-indigo-700">
                    10+ Years Experience
                  </span>

                  <span className="rounded-full bg-green-100 px-4 py-2 text-sm text-green-700">
                    15k+ Students
                  </span>

                  <span className="rounded-full bg-purple-100 px-4 py-2 text-sm text-purple-700">
                    Industry Mentor
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 py-24 text-center text-white px-6">
        <h2 className="text-4xl md:text-5xl font-bold">
          Start Building Your Career Today
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80">
          Join thousands of students who transformed their careers with
          our industry-focused Full Stack Development Program.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <div className="rounded-xl bg-white/10 px-5 py-3">
            🎓 Certificate Included
          </div>

          <div className="rounded-xl bg-white/10 px-5 py-3">
            💼 Career Support
          </div>

          <div className="rounded-xl bg-white/10 px-5 py-3">
            📚 Lifetime Access
          </div>

          <div className="rounded-xl bg-white/10 px-5 py-3">
            🛡️ Money Back Guarantee
          </div>
        </div>

        <button className="mt-10 rounded-2xl bg-white px-10 py-4 text-lg font-bold text-indigo-600 shadow-xl hover:scale-105 transition">
          Enroll Now • $99
        </button>
      </section>

      {/* FOOTER */}
      <footer className="border-t bg-white py-10">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-xl font-bold">Your Academy</h3>

          <p className="mt-2 text-gray-500">
            Empowering future developers through practical education.
          </p>

          <p className="mt-6 text-sm text-gray-400">
            © 2026 Your Academy. All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}