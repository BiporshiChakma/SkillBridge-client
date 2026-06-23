"use client";

import Image from "next/image";
import { Users, Video, Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeatureProps {
  className?: string;
}

const courses = [
  {
    title: "Full-Stack Web Developer Bootcamp",
    category: "Web Development",
    image: "/New folder/cart/img-1.jpg",
    price: "$79",
    rating: "4.9",
    reviews: "307",
    enrolled: "300+",
    videos: "38",
  },
  {
    title: "Master Essential UI Design Using Figma",
    category: "UI/UX Design",
    image: "/New folder/cart/img-2.jpg",
    price: "$49",
    rating: "4.8",
    reviews: "153",
    enrolled: "350+",
    videos: "30",
  },
  {
    title: "Ultimate Guide to Online Marketing",
    category: "Digital Marketing",
    image: "/New folder/cart/img-3.jpg",
    price: "$59",
    rating: "4.9",
    reviews: "209",
    enrolled: "350+",
    videos: "35",
  },
    {
    title: "Master In Cyber Security",
    category: "Cyber Security",
    image: "/New folder/cart/img-4.jpg",
    price: "$100",
    rating: "4.0",
    reviews: "201",
    enrolled: "150+",
    videos: "50",
  },
    {
    title: "Graphics Design Bootcamp",
    category: "Graphics Design",
    image: "/New folder/cart/img-5.jpg",
    price: "$50",
    rating: "4.9",
    reviews: "300",
    enrolled: "500+",
    videos: "100",
  },
   {
    title: "Data Science with Python",
    category: "Data Science",
    image: "/New folder/cart/img-6.jpg",
    price: "$150",
    rating: "4.9",
    reviews: "150",
    enrolled: "200+",
    videos: "150",
  },
];

export function Feature({ className }: FeatureProps) {
  return (
    <section className={cn("pb-10", className)}>
      <div className="container mx-auto">
        <div className="mx-auto max-w-7xl">
          {/* Heading */}
          <div className="mb-12 text-center">
            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-600">
             Popular Course
            </span>
            <h2 className="text-3xl font-bold md:text-4xl pt-4">
              Explore Top Courses <br /> Loved by Learners
            </h2>
           
          </div>

          {/* Cards */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                {/* Image */}
                <div className="relative">
                  <Image
                    src={course.image}
                    alt={course.title}
                    width={500}
                    height={300}
                    className="h-72 w-full object-cover"
                  />

                  {/* Price Badge */}
                  <div className="absolute -bottom-10 right-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#005f46] text-2xl font-bold text-white shadow-lg">
                    {course.price}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 pt-14">
                  <p className="text-sm text-gray-500">
                    {course.category}
                  </p>

                  <h3 className="mt-3 text-3xl font-bold leading-tight text-gray-900">
                    {course.title}
                  </h3>

                  {/* Rating */}
                  <div className="mt-4 flex items-center gap-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>

                    <span className="text-gray-500">
                      {course.rating} ({course.reviews})
                    </span>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between border-t px-6 py-5">
                  <div className="flex items-center gap-2 text-gray-700">
                    <Users className="h-4 w-4" />
                    <span>{course.enrolled} Enrolled</span>
                  </div>

                  <div className="flex items-center gap-2 text-gray-700">
                    <Video className="h-4 w-4" />
                    <span>{course.videos} Videos</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}