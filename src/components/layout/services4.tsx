"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface Services4Props {
  className?: string;
}

const courses = [
  {
    title: "Content Writing",
    description: "Learn content writing, copywriting free blogging from industry experts.",
    image: "/New folder/course_cat/6.png",
  },
  {
    title: "Web Development",
    description:
      "Master HTML, CSS, JavaScript, React and modern web technologies.",
    image: "/New folder/course_cat/1.png",
  },
  {
    title: "Graphic Design",
    description:
      "Create stunning visual designs using industry-standard tools and techniques.",
    image: "/New folder/course_cat/2.png",
  },
    {
    title: "UI/UX Design",
    description:
      "Create stunning visual designs using industry-standard tools and techniques.",
    image: "/New folder/course_cat/3.png",
  },
   {
    title: "Busness Mangament",
    description:
      "Create stunning visual designs using industry-standard tools and techniques.",
    image: "/New folder/course_cat/4.png",
  },
   {
    title: "Data Science",
    description:
      "Create stunning visual designs using industry-standard tools and techniques.",
    image: "/New folder/course_cat/5.png",
  },
   {
    title: "Cyber Security",
    description:
      "Create stunning visual designs using industry-standard tools and techniques.",
    image: "/New folder/course_cat/6.png",
  },
   {
    title: "Digital Marketing",
    description:
      "Create stunning visual designs using industry-standard tools and techniques.",
    image: "/New folder/course_cat/7.png",
  },
];

export function Services4({ className }: Services4Props) {
  return (
    <section className={cn("py-16", className)}>
      <div className="container mx-auto">
        <div className="mx-auto max-w-6xl">
          {/* Heading */}
          <div className="mb-12 text-center">
             <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-600">
             Top Categories
            </span>
            <h2 className="text-3xl font-semibold md:text-4xl pt-4">
             Innovative Services for <br /> Modern Learning
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Explore our most popular learning categories and build the skills
              needed for your future career.
            </p>
          </div>

          {/* Cards */}
          <div className="grid gap-8 md:grid-cols-3 lg:grid-cols-4">
            {courses.map((course, index) => (
              <div
                key={index}
                className="group rounded-3xl border border-gray-100 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl"
              >
                <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-r from-pink-100 to-purple-100 mx-auto">
                  <Image
                    src={course.image}
                    alt={course.title}
                    width={56}
                    height={56}
                    className="object-contain"
                  />
                </div>

                <h3 className="mb-3 text-xl font-bold text-gray-900">
                  {course.title}
                </h3>

                <p className="mb-6 text-gray-500 leading-relaxed">
                  {course.description}
                </p>

               <button className="group rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-2 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                      <span className="flex items-center gap-2">
                                 Explore Courses
                               <span className="transition-transform duration-300 group-hover:translate-x-1">
                                   →
                     </span>
                       </span>
                    </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}