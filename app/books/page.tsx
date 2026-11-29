"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const books = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Mind-Body Wellness",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500",
    description:
      "A practical guide to building good habits and breaking bad ones.",
  },
  {
    id: 2,
    title: "The 4-Hour Body",
    author: "Timothy Ferriss",
    category: "Weight Loss",
    rating: "4.5",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500",
    description:
      "Explore practical approaches to improving your body and fitness.",
  },
  {
    id: 3,
    title: "Bigger Leaner Stronger",
    author: "Michael Matthews",
    category: "Strength Training",
    rating: "4.7",
    image:
      "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=500",
    description:
      "A guide to building muscle, increasing strength and improving fitness.",
  },
  {
    id: 4,
    title: "The Blue Zones",
    author: "Dan Buettner",
    category: "Longevity & Healthy Aging",
    rating: "4.6",
    image:
      "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=500",
    description:
      "Discover lifestyle habits associated with longevity and healthy aging.",
  },
  {
    id: 5,
    title: "Deep Nutrition",
    author: "Catherine Shanahan",
    category: "Nutrition & Diet",
    rating: "4.6",
    image:
      "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=500",
    description:
      "Understand the relationship between nutrition and overall health.",
  },
  {
    id: 6,
    title: "The Yoga Bible",
    author: "Christina Brown",
    category: "Yoga",
    rating: "4.5",
    image:
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500",
    description:
      "Explore yoga poses, techniques and practices for everyday wellness.",
  },
  {
    id: 7,
    title: "Born to Run",
    author: "Christopher McDougall",
    category: "Running",
    rating: "4.7",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500",
    description:
      "An inspiring exploration of running, endurance and human potential.",
  },
  {
    id: 8,
    title: "Why We Sleep",
    author: "Matthew Walker",
    category: "Sleep & Recovery",
    rating: "4.8",
image: "https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=500",
    description:
      "Discover the importance of sleep for health, recovery and performance.",
  },
{
    id: 9,
    title: "The Heart Book",
    author: "Dr. William Davis",
    category: "Cardiovascular Fitness",
    rating: "4.5",
   image:
  "https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=500",
    description: "Explore heart health and lifestyle approaches to cardiovascular wellness.",
  },
  {
    id: 10,
    title: "Walking for Health",
    author: "Mark Fenton",
    category: "Walking & Hiking",
    rating: "4.5",
    image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=500",
    description: "Discover how walking and hiking can support an active lifestyle.",
  },
  {
    id: 11,
    title: "Pilates Anatomy",
    author: "Rael Isacowitz",
    category: "Pilates",
    rating: "4.6",
image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=500",
    description: "Understand Pilates movements, body alignment and core strength.",
  },
  {
    id: 12,
    title: "Becoming a Supple Leopard",
    author: "Dr. Kelly Starrett",
    category: "Mobility & Flexibility",
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=500",
    description: "Learn practical mobility techniques to improve movement and performance.",
  },
  {
    id: 13,
    title: "Roar",
    author: "Stacy T. Sims",
    category: "Women’s Fitness",
    rating: "4.6",
  image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=500",
    description: "Explore approaches to women's health, nutrition and athletic performance.",
  },
  {
    id: 14,
    title: "The Men's Health Big Book of Exercises",
    author: "Adam Campbell",
    category: "Men’s Fitness",
    rating: "4.5",
  image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=500",
    description: "Explore exercises and training approaches for building strength and fitness.",
  },
  {
    id: 15,
    title: "The Sports Gene",
    author: "David Epstein",
    category: "Sports Performance",
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=500",
    description: "Explore the science of athletic ability, training and sports performance.",
  },
  {
    id: 16,
    title: "Functional Training",
    author: "Michael Boyle",
    category: "Functional Fitness",
    rating: "4.6",
   image: "https://images.unsplash.com/photo-1513001900722-370f803f498d?w=500",
    description: "Learn movement-based training methods for strength and coordination.",
  },
  {
    id: 17,
    title: "HIIT: High Intensity Interval Training",
    author: "Sean Bartram",
    category: "HIIT & Conditioning",
    rating: "4.5",
   image: "https://images.unsplash.com/photo-1519791883288-dc8bd696e667?w=500",
    description: "Explore interval training methods designed to improve fitness and conditioning.",
  },
  {
    id: 18,
    title: "Rebuilding Milo",
    author: "Dr. Aaron Horschig",
    category: "Recovery & Injury Prevention",
    rating: "4.8",
   image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=500",
    description: "Understand movement, injury prevention and physical recovery.",
  },
  {
    id: 19,
    title: "The Outdoor Athlete",
    author: "Doug Mayer",
    category: "Outdoor Fitness",
    rating: "4.5",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=500",
    description: "Discover outdoor movement, endurance and active lifestyle practices.",
  },
  {
    id: 20,
    title: "The Future of Fitness",
    author: "Various Authors",
    category: "Fitness Technology",
    rating: "4.5",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500",
    description: "Explore technology and digital tools shaping modern fitness.",
  },
  {
    id: 21,
    title: "Exercise Is Medicine",
    author: "American College of Sports Medicine",
    category: "Specialized Fitness",
    rating: "4.6",
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=500",
    description: "Explore the role of physical activity in supporting health and wellbeing.",
  },
];

const categories = [
  "All Categories",
  "Weight Loss",
  "Nutrition & Diet",
  "Strength Training",
  "Cardiovascular Fitness",
  "Running",
  "Walking & Hiking",
  "Yoga",
  "Pilates",
  "Mobility & Flexibility",
  "Longevity & Healthy Aging",
  "Women’s Fitness",
  "Men’s Fitness",
  "Sports Performance",
  "Functional Fitness",
  "HIIT & Conditioning",
  "Recovery & Injury Prevention",
  "Sleep & Recovery",
  "Mind-Body Wellness",
  "Outdoor Fitness",
  "Fitness Technology",
  "Specialized Fitness",
];

export default function BooksPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const matchesSearch =
        book.title.toLowerCase().includes(search.toLowerCase()) ||
        book.author.toLowerCase().includes(search.toLowerCase()) ||
        book.category.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All Categories" || book.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  return (
    <main className="min-h-screen bg-[#F8FAF7]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#063B35] px-5 py-20 text-white sm:px-8 lg:py-28">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#A6D96A]/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#A6D96A]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex rounded-full border border-[#A6D96A]/40 bg-[#A6D96A]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#B8E986]">
              Fitness Knowledge Library
            </div>

            <h1 className="text-4xl font-normal leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Discover Books That
              <span className="block font-bold text-[#B8E986]">
                Inspire Better Health
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-sm leading-8 text-white/75 sm:text-base">
              Explore books from leading fitness, health, nutrition and
              wellness authors. Find knowledge and inspiration to support
              your fitness journey.
            </p>

            <a
              href="#books-library"
              className="mt-9 inline-flex items-center rounded-full bg-[#A6D96A] px-7 py-3.5 text-sm font-bold text-[#063B35] transition hover:bg-white"
            >
              Explore Books <span className="ml-2">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-14 sm:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#70A64A]">
            Knowledge That Moves You
          </p>

          <h2 className="mt-3 text-3xl font-normal tracking-tight text-[#063B35] sm:text-4xl">
            Explore Our <span className="font-bold">Book Collection</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#718078]">
            Discover valuable insights from experienced authors and
            professionals across different areas of fitness and wellness.
          </p>
        </div>
      </section>

      {/* Books Library */}
      <section
        id="books-library"
        className="scroll-mt-20 px-5 pb-20 sm:px-8"
      >
        <div className="mx-auto max-w-7xl">
          {/* Search and Filters */}
          <div className="mb-9 rounded-2xl border border-[#E3EDE1] bg-white p-5 shadow-sm sm:p-7">
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#70A64A]">
                  Find Your Next Read
                </p>
                <h3 className="mt-2 text-2xl font-bold text-[#063B35]">
                  Browse the Library
                </h3>
              </div>

              <div className="grid w-full gap-3 sm:grid-cols-2 md:max-w-2xl">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by book or author..."
                  className="w-full rounded-xl border border-[#DCE8D9] bg-[#FAFCF9] px-4 py-3 text-sm text-[#174B38] outline-none transition placeholder:text-[#9AA69E] focus:border-[#78B957]"
                />

                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-[#DCE8D9] bg-[#FAFCF9] px-4 py-3 text-sm text-[#174B38] outline-none focus:border-[#78B957]"
                >
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm text-[#718078]">
              Showing{" "}
              <span className="font-bold text-[#063B35]">
                {filteredBooks.length}
              </span>{" "}
              books
            </p>

            <button
              onClick={() => {
                setSearch("");
                setCategory("All Categories");
              }}
              className="text-sm font-bold text-[#579447] transition hover:text-[#063B35]"
            >
              Clear Filters
            </button>
          </div>

          {/* Books Grid */}
          {filteredBooks.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredBooks.map((book) => (
                <article
                  key={book.id}
                  className="group overflow-hidden rounded-2xl border border-[#E6EDE4] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative h-64 overflow-hidden bg-[#EAF3E7]">
                    <img
                      src={book.image}
                      alt={book.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    <div className="absolute left-4 top-4 rounded-full bg-[#063B35] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-white">
                      {book.category}
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center gap-1 text-sm text-[#D69B28]">
                      <span>★</span>
                      <span className="font-bold">{book.rating}</span>
                      <span className="ml-1 text-xs text-[#87938B]">
                        Rating
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-bold text-[#063B35] transition group-hover:text-[#579447]">
                      {book.title}
                    </h3>

                    <p className="mt-1 text-sm text-[#718078]">
                      By {book.author}
                    </p>

                    <p className="mt-3 line-clamp-2 text-xs leading-6 text-[#829087]">
                      {book.description}
                    </p>

                    <Link
                      href={`/books/${book.id}`}
                      className="mt-5 flex w-full items-center justify-center rounded-full border border-[#A6D96A] px-4 py-3 text-sm font-bold text-[#063B35] transition hover:bg-[#A6D96A]"
                    >
                      View Book Details <span className="ml-2">→</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#C9DCC4] bg-white px-5 py-16 text-center">
              <div className="text-4xl">📚</div>
              <h3 className="mt-4 text-xl font-bold text-[#063B35]">
                No Books Found
              </h3>
              <p className="mt-2 text-sm text-[#718078]">
                Try changing your search or category filters.
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setCategory("All Categories");
                }}
                className="mt-5 rounded-full bg-[#A6D96A] px-6 py-3 text-sm font-bold text-[#063B35] transition hover:bg-[#8FC957]"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#EAF4E6] px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#70A64A]">
            Keep Learning
          </p>

          <h2 className="mt-3 text-3xl font-bold text-[#063B35] sm:text-4xl">
            Knowledge Builds Better Fitness
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#718078]">
            Explore expert knowledge, discover new ideas and take the next
            step in your health and wellness journey.
          </p>

          <Link
            href="/experts"
            className="mt-7 inline-flex rounded-full bg-[#063B35] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#14594D]"
          >
            Discover Fitness Experts →
          </Link>
        </div>
      </section>
    </main>
  );
}
