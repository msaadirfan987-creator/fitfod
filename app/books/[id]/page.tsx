"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

const books = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Mind-Body Wellness",
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=700",
    description:
      "A practical guide to building good habits and breaking bad ones.",
    details:
      "Discover practical ideas for creating positive daily routines, developing consistency and making meaningful improvements through small actions.",
  },
  {
    id: 2,
    title: "The 4-Hour Body",
    author: "Timothy Ferriss",
    category: "Weight Loss",
    rating: "4.5",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=700",
    description:
      "Explore practical approaches to improving your body and fitness.",
    details:
      "Explore different approaches to physical performance, fitness routines and lifestyle improvements.",
  },
  {
    id: 3,
    title: "Bigger Leaner Stronger",
    author: "Michael Matthews",
    category: "Strength Training",
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=700",
    description:
      "A guide to building muscle, increasing strength and improving fitness.",
    details:
      "Explore strength training principles, muscle development and practical approaches to improving physical fitness.",
  },
  {
    id: 4,
    title: "The Blue Zones",
    author: "Dan Buettner",
    category: "Longevity & Healthy Aging",
    rating: "4.6",
    image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=700",
    description:
      "Discover lifestyle habits associated with longevity and healthy aging.",
    details:
      "Learn about lifestyle practices, everyday habits and wellness ideas associated with long and healthy lives.",
  },
  {
    id: 5,
    title: "Deep Nutrition",
    author: "Catherine Shanahan",
    category: "Nutrition & Diet",
    rating: "4.6",
    image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=700",
    description:
      "Understand the relationship between nutrition and overall health.",
    details:
      "Explore nutrition concepts and understand how food choices relate to everyday health and wellbeing.",
  },
  {
    id: 6,
    title: "The Yoga Bible",
    author: "Christina Brown",
    category: "Yoga",
    rating: "4.5",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=700",
    description:
      "Explore yoga poses, techniques and practices for everyday wellness.",
    details:
      "Discover yoga practices, poses and techniques that introduce different aspects of movement and mindfulness.",
  },
  {
    id: 7,
    title: "Born to Run",
    author: "Christopher McDougall",
    category: "Running",
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=700",
    description:
      "An inspiring exploration of running, endurance and human potential.",
    details:
      "Explore the world of running, endurance and the human ability to develop physical performance.",
  },
  {
    id: 8,
    title: "Why We Sleep",
    author: "Matthew Walker",
    category: "Sleep & Recovery",
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=700",
    description:
      "Discover the importance of sleep for health, recovery and performance.",
    details:
      "Understand the importance of sleep and its relationship with daily performance, recovery and overall wellbeing.",
  },
  {
    id: 9,
    title: "The Heart Book",
    author: "Dr. William Davis",
    category: "Cardiovascular Fitness",
    rating: "4.5",
    image: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=700",
    description:
      "Explore heart health and lifestyle approaches to cardiovascular wellness.",
    details:
      "Explore topics related to cardiovascular wellness and the role of everyday lifestyle choices in heart health.",
  },
  {
    id: 10,
    title: "Walking for Health",
    author: "Mark Fenton",
    category: "Walking & Hiking",
    rating: "4.5",
    image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=700",
    description:
      "Discover how walking and hiking can support an active lifestyle.",
    details:
      "Learn about walking, outdoor movement and ways to make physical activity part of everyday life.",
  },
  {
    id: 11,
    title: "Pilates Anatomy",
    author: "Rael Isacowitz",
    category: "Pilates",
    rating: "4.6",
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=700",
    description:
      "Understand Pilates movements, body alignment and core strength.",
    details:
      "Explore Pilates movements, body alignment and the role of core strength in controlled movement.",
  },
  {
    id: 12,
    title: "Becoming a Supple Leopard",
    author: "Dr. Kelly Starrett",
    category: "Mobility & Flexibility",
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=700",
    description:
      "Learn practical mobility techniques to improve movement and performance.",
    details:
      "Discover movement concepts and mobility techniques designed to support flexibility and physical performance.",
  },
  {
    id: 13,
    title: "Roar",
    author: "Stacy T. Sims",
    category: "Women’s Fitness",
    rating: "4.6",
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=700",
    description:
      "Explore approaches to women's health, nutrition and athletic performance.",
    details:
      "Explore topics related to women's fitness, nutrition and athletic performance.",
  },
  {
    id: 14,
    title: "The Men's Health Big Book of Exercises",
    author: "Adam Campbell",
    category: "Men’s Fitness",
    rating: "4.5",
    image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=700",
    description:
      "Explore exercises and training approaches for building strength and fitness.",
    details:
      "Discover different exercise approaches and training ideas for developing strength and maintaining an active lifestyle.",
  },
  {
    id: 15,
    title: "The Sports Gene",
    author: "David Epstein",
    category: "Sports Performance",
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=700",
    description:
      "Explore the science of athletic ability, training and sports performance.",
    details:
      "Explore the relationship between athletic ability, training, genetics and sports performance.",
  },
  {
    id: 16,
    title: "Functional Training",
    author: "Michael Boyle",
    category: "Functional Fitness",
    rating: "4.6",
    image: "https://images.unsplash.com/photo-1513001900722-370f803f498d?w=700",
    description:
      "Learn movement-based training methods for strength and coordination.",
    details:
      "Discover functional movement concepts and training approaches that focus on strength, balance and coordination.",
  },
  {
    id: 17,
    title: "HIIT: High Intensity Interval Training",
    author: "Sean Bartram",
    category: "HIIT & Conditioning",
    rating: "4.5",
    image: "https://images.unsplash.com/photo-1519791883288-dc8bd696e667?w=700",
    description:
      "Explore interval training methods designed to improve fitness and conditioning.",
    details:
      "Learn about high-intensity interval training and different approaches to physical conditioning.",
  },
  {
    id: 18,
    title: "Rebuilding Milo",
    author: "Dr. Aaron Horschig",
    category: "Recovery & Injury Prevention",
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=700",
    description:
      "Understand movement, injury prevention and physical recovery.",
    details:
      "Explore movement quality, physical recovery and approaches to understanding common training-related challenges.",
  },
  {
    id: 19,
    title: "The Outdoor Athlete",
    author: "Doug Mayer",
    category: "Outdoor Fitness",
    rating: "4.5",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=700",
    description:
      "Discover outdoor movement, endurance and active lifestyle practices.",
    details:
      "Explore outdoor fitness, endurance activities and ways to enjoy an active lifestyle in natural environments.",
  },
  {
    id: 20,
    title: "The Future of Fitness",
    author: "Various Authors",
    category: "Fitness Technology",
    rating: "4.5",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700",
    description:
      "Explore technology and digital tools shaping modern fitness.",
    details:
      "Discover how technology, digital platforms and modern tools are influencing the fitness industry.",
  },
  {
    id: 21,
    title: "Exercise Is Medicine",
    author: "American College of Sports Medicine",
    category: "Specialized Fitness",
    rating: "4.6",
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=700",
    description:
      "Explore the role of physical activity in supporting health and wellbeing.",
    details:
      "Explore the connection between physical activity, general health and wellbeing.",
  },
];

export default function BookDetailPage() {
  const params = useParams();
  const bookId = Number(params.id);

  const book = books.find((item) => item.id === bookId);

  if (!book) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F8FAF7] px-5">
        <div className="max-w-md rounded-3xl border border-[#E3EDE1] bg-white p-10 text-center shadow-sm">
          <div className="text-5xl">📚</div>

          <h1 className="mt-5 text-2xl font-bold text-[#063B35]">
            Book Not Found
          </h1>

          <p className="mt-3 text-sm leading-7 text-[#718078]">
            Sorry, the book you are looking for could not be found.
          </p>

          <Link
            href="/books"
            className="mt-7 inline-flex rounded-full bg-[#A6D96A] px-7 py-3 font-bold text-[#063B35] transition hover:bg-[#8FC957]"
          >
            Back to Books
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8FAF7]">

      {/* Hero Section */}
      <section className="bg-[#063B35] px-5 py-12 text-white sm:px-8">
        <div className="mx-auto max-w-7xl">

          <Link
            href="/books"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#B8E986] transition hover:text-white"
          >
            ← Back to Books Library
          </Link>

          <div className="mt-12 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B8E986]">
              Fitness Knowledge Library
            </p>

            <h1 className="mt-5 text-3xl font-bold leading-tight sm:text-5xl">
              {book.title}
            </h1>

            <p className="mt-4 text-base text-white/70 sm:text-lg">
              Discover knowledge, ideas and inspiration for better health.
            </p>
          </div>

        </div>
      </section>

      {/* Book Details */}
      <section className="px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-2">

          {/* Book Image */}
          <div className="mx-auto w-full max-w-md">
            <div className="overflow-hidden rounded-3xl border border-[#E3EDE1] bg-white p-4 shadow-lg">
              <img
                src={book.image}
                alt={book.title}
                className="h-[440px] w-full rounded-2xl object-cover"
              />
            </div>

            <div className="mt-5 rounded-2xl border border-[#E3EDE1] bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#70A64A]">
                Book Category
              </p>

              <p className="mt-2 text-lg font-bold text-[#063B35]">
                {book.category}
              </p>
            </div>
          </div>

          {/* Information */}
          <div className="pt-2">

            <span className="inline-flex rounded-full bg-[#E8F4DF] px-4 py-2 text-xs font-bold uppercase tracking-wide text-[#579447]">
              {book.category}
            </span>

            <h2 className="mt-6 text-3xl font-bold leading-tight text-[#063B35] sm:text-4xl">
              {book.title}
            </h2>

            <p className="mt-3 text-base text-[#718078]">
              Written by{" "}
              <span className="font-bold text-[#063B35]">
                {book.author}
              </span>
            </p>

            <div className="mt-6 flex items-center gap-2">
              <span className="text-2xl text-[#D69B28]">★</span>

              <span className="text-lg font-bold text-[#063B35]">
                {book.rating}
              </span>

              <span className="text-sm text-[#87938B]">
                Book Rating
              </span>
            </div>

            <div className="my-8 h-px bg-[#DFE9DC]" />

            <h3 className="text-xl font-bold text-[#063B35]">
              About This Book
            </h3>

            <p className="mt-4 text-sm leading-8 text-[#718078] sm:text-base">
              {book.description}
            </p>

            <p className="mt-4 text-sm leading-8 text-[#718078] sm:text-base">
              {book.details}
            </p>

            {/* Book Information Card */}
            <div className="mt-8 rounded-2xl border border-[#E3EDE1] bg-white p-6 shadow-sm">

              <h3 className="text-lg font-bold text-[#063B35]">
                Book Information
              </h3>

              <div className="mt-5 space-y-4">

                <div className="flex justify-between gap-4 border-b border-[#EEF2EC] pb-4">
                  <span className="text-sm text-[#87938B]">
                    Book Title
                  </span>

                  <span className="text-right text-sm font-semibold text-[#063B35]">
                    {book.title}
                  </span>
                </div>

                <div className="flex justify-between gap-4 border-b border-[#EEF2EC] pb-4">
                  <span className="text-sm text-[#87938B]">
                    Author
                  </span>

                  <span className="text-right text-sm font-semibold text-[#063B35]">
                    {book.author}
                  </span>
                </div>

                <div className="flex justify-between gap-4 border-b border-[#EEF2EC] pb-4">
                  <span className="text-sm text-[#87938B]">
                    Category
                  </span>

                  <span className="text-right text-sm font-semibold text-[#063B35]">
                    {book.category}
                  </span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-sm text-[#87938B]">
                    Rating
                  </span>

                  <span className="text-sm font-bold text-[#D69B28]">
                    ★ {book.rating} / 5
                  </span>
                </div>

              </div>
            </div>

            {/* Buttons */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">

              <Link
                href="/books"
                className="inline-flex flex-1 items-center justify-center rounded-full bg-[#A6D96A] px-7 py-4 text-sm font-bold text-[#063B35] transition hover:bg-[#8FC957]"
              >
                ← Explore More Books
              </Link>

              <Link
                href="/experts"
                className="inline-flex flex-1 items-center justify-center rounded-full border border-[#A6D96A] px-7 py-4 text-sm font-bold text-[#063B35] transition hover:bg-[#EAF4E6]"
              >
                Discover Experts →
              </Link>

            </div>

          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#EAF4E6] px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#70A64A]">
            Keep Learning
          </p>

          <h2 className="mt-4 text-3xl font-bold text-[#063B35] sm:text-4xl">
            Knowledge Builds Better Fitness
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#718078]">
            Explore our collection of fitness, health, nutrition and wellness
            books to discover new ideas and inspiration.
          </p>

          <Link
            href="/books"
            className="mt-7 inline-flex rounded-full bg-[#063B35] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#14594D]"
          >
            Browse All Books →
          </Link>

        </div>
      </section>

    </main>
  );
}
