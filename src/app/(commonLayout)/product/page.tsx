"use client";

import { useState } from "react";
import Image from "next/image";
import { Star, Users, Video } from "lucide-react";
import { cn } from "@/lib/utils";

const courses = [
  {
    title: "Content Writing",
    description:
      "Learn content writing, copywriting and blogging from industry experts.",
     image: "/New folder/cart/img-1.jpg",
    category: "Writing",
    price: "$49",
    rating: 4.8,
    reviews: 120,
    enrolled: "2.1k",
    videos: 24,
  },
  {
    title: "Web Development",
    description:
      "Master HTML, CSS, JavaScript, React and modern web technologies.",
     image: "/New folder/cart/img-2.jpg",
    category: "Development",
    price: "$99",
    rating: 4.9,
    reviews: 250,
    enrolled: "5.4k",
    videos: 60,
  },
  {
    title: "Graphic Design",
    description:
      "Create stunning visual designs using industry-standard tools.",
      image: "/New folder/cart/img-3.jpg",
    category: "Design",
    price: "$59",
    rating: 4.7,
    reviews: 180,
    enrolled: "3.2k",
    videos: 40,
  },
  {
    title: "UI/UX Design",
    description:
      "Learn UI/UX principles and create user-friendly interfaces.",
    image: "/New folder/cart/img-4.jpg",
    category: "Design",
    price: "$79",
    rating: 4.8,
    reviews: 210,
    enrolled: "4.1k",
    videos: 35,
  },
  {
    title: "Business Management",
    description:
      "Learn leadership, planning and business strategy skills.",
      image: "/New folder/cart/img-5.jpg",
    category: "Business",
    price: "$69",
    rating: 4.6,
    reviews: 150,
    enrolled: "2.8k",
    videos: 30,
  },
  {
    title: "Data Science",
    description:
      "Analyze data, build models and learn AI fundamentals.",
     image: "/New folder/cart/img-6.jpg",
    category: "Data",
    price: "$120",
    rating: 4.9,
    reviews: 300,
    enrolled: "6.5k",
    videos: 80,
  },
];

const categories = [
  "All",
  "Development",
  "Design",
  "Writing",
  "Business",
  "Data",
];

export default function CoursesPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = courses.filter((course) => {
    const matchCategory =
      activeCategory === "All" || course.category === activeCategory;

    const matchSearch =
      course.title.toLowerCase().includes(search.toLowerCase()) ||
      course.description.toLowerCase().includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white px-6 py-16">

      {/* HEADER */}
      <div className="mx-auto max-w-6xl text-center">
        <h1 className="text-4xl font-bold">Explore Courses</h1>
        <p className="mt-2 text-gray-500">
          Search, filter and start learning today
        </p>
      </div>

      {/* SEARCH */}
      <div className="mx-auto mt-10 max-w-3xl">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search courses..."
          className="w-full rounded-xl border border-gray-200 px-5 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* FILTER */}
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm transition",
              activeCategory === cat
                ? "bg-blue-600 text-white"
                : "bg-white hover:bg-gray-100"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* GRID */}
      <div className="mx-auto mt-12 grid max-w-6xl gap-8 md:grid-cols-2 lg:grid-cols-3">

        {filtered.length === 0 ? (
          <p className="col-span-full text-center text-gray-500">
            No courses found.
          </p>
        ) : (
          filtered.map((course, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-3xl bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* IMAGE */}
              <div className="relative overflow-hidden">
                <Image
                  src={course.image}
                  alt={course.title}
                  width={500}
                  height={300}
                  className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* CATEGORY */}
                <div className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs text-white backdrop-blur">
                  {course.category}
                </div>

                {/* PRICE */}
                <div className="absolute -bottom-6 right-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 text-lg font-bold text-white shadow-xl">
                  {course.price}
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-6 pt-10">
                <h3 className="text-xl font-bold group-hover:text-blue-600 transition">
                  {course.title}
                </h3>

                <p className="mt-2 text-sm text-gray-500 line-clamp-2">
                  {course.description}
                </p>

                {/* RATING */}
                <div className="mt-4 flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>

                  <span className="text-sm text-gray-500">
                    {course.rating} ({course.reviews})
                  </span>
                </div>
              </div>

              {/* FOOTER */}
              <div className="flex items-center justify-between border-t bg-gray-50 px-6 py-4 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <Users className="h-4 w-4 text-blue-600" />
                  {course.enrolled}
                </div>

                <div className="flex items-center gap-2 text-gray-600">
                  <Video className="h-4 w-4 text-purple-600" />
                  {course.videos}
                </div>
              </div>

              {/* HOVER BUTTON */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition group-hover:bg-black/40 group-hover:opacity-100">
                <button className="rounded-xl bg-white px-6 py-2 font-semibold shadow-lg hover:scale-105 transition">
                  View Course
                </button>
              </div>
            </div>
          ))
        )}

      </div>
    </div>
  );
}