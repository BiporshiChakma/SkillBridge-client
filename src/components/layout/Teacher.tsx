"use client";

import Image from "next/image";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { cn } from "@/lib/utils";

interface TeacherProps {
  className?: string;
}

const teachers = [
  {
    name: "Sophia Collins",
    role: "Frontend Developer",
    image: "/tutor/team1.jpg",
  },
  {
    name: "Michael Reynolds",
    role: "ML Expert",
    image: "/tutor/team2.jpg",
  },
  {
    name: "Emma Harrison",
    role: "Senior UX/UI Designer",
    image: "/tutor/team3.jpg",
  },
  {
    name: "Brandon Nicholls",
    role: "Full Stack Developer",
    image: "/tutor/team4.jpg",
  },
];

export function Teacher({ className }: TeacherProps) {
  return (
    <section className={cn("py-20", className)}>
      <div className="container mx-auto">
        <div className="mx-auto max-w-7xl">
          {/* Heading */}
          <div className="mb-14 text-center">
            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-600">
              Our Instructors
            </span>

            <h2 className="mt-4 text-4xl font-bold md:text-5xl">
              Meet Our Experts
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-gray-500">
              Learn from industry-leading professionals dedicated to helping
              you gain practical skills and accelerate your career growth.
            </p>
          </div>

          {/* Teachers Grid */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {teachers.map((teacher, index) => (
              <div
                key={index}
                className="group overflow-hidden rounded-3xl bg-white shadow-lg transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
              >
                {/* Image */}
                <div className="relative overflow-hidden">
                  <Image
                    src={teacher.image}
                    alt={teacher.name}
                    width={400}
                    height={500}
                    className="h-[350px] w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

                 {/* Social Icons */}
<div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 translate-y-10 gap-3 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
  
  <a
    href="#"
    className="rounded-full bg-white p-3 text-gray-700 shadow-lg transition hover:bg-blue-600 hover:text-white"
  >
    <FaFacebookF size={18} />
  </a>

  <a
    href="#"
    className="rounded-full bg-white p-3 text-gray-700 shadow-lg transition hover:bg-sky-500 hover:text-white"
  >
    <FaTwitter size={18} />
  </a>

  <a
    href="#"
    className="rounded-full bg-white p-3 text-gray-700 shadow-lg transition hover:bg-pink-500 hover:text-white"
  >
    <FaInstagram size={18} />
  </a>

  <a
    href="#"
    className="rounded-full bg-white p-3 text-gray-700 shadow-lg transition hover:bg-blue-700 hover:text-white"
  >
    <FaLinkedinIn size={18} />
  </a>

</div>
                </div>

                {/* Content */}
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-gray-900">
                    {teacher.name}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-blue-600">
                    {teacher.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}