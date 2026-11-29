import Link from "next/link";

const features = [
  {
    icon: "🔎",
    title: "Discover Experts",
    description:
      "Explore fitness professionals across different categories, specialties, and areas of expertise.",
  },
  {
    icon: "📚",
    title: "Explore Knowledge",
    description:
      "Discover books, educational resources, and valuable insights from respected fitness professionals.",
  },
  {
    icon: "🎙️",
    title: "Amplify Voices",
    description:
      "Help fitness professionals share their knowledge through podcasts and digital content.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-[#14243A]">

      {/* Hero */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-[#91B82D]">
              ABOUT FITNESSXPODS
            </p>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
              More Than a Directory.
              <span className="block text-[#91B82D]">
                A Platform for Influence.
              </span>
            </h1>

            <p className="mt-7 max-w-3xl text-base leading-8 text-gray-600 md:text-lg">
              FitnessXpods brings together the people, ideas, and conversations
              shaping the global fitness industry. Our goal is to make it
              easier to discover knowledgeable professionals and connect
              their expertise with audiences around the world.
            </p>

            <p className="mt-4 max-w-3xl text-base leading-8 text-gray-600 md:text-lg">
              Alongside our expert directory, we help fitness professionals
              develop and produce high-quality podcasts, from recording and
              editing to video content and publishing.
            </p>

            <Link
              href="/experts"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#B5DE45] px-8 py-4 text-sm font-bold text-[#14243A] transition hover:bg-[#A3CF30]"
            >
              Discover Our Approach
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-[#F7F9F5] px-6 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-[#91B82D]">
              OUR MISSION
            </p>

            <h2 className="text-3xl font-extrabold leading-tight md:text-4xl">
              Connecting Fitness Knowledge With the World
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              The fitness industry is full of experienced coaches, researchers,
              authors, and professionals with valuable knowledge. Finding the
              right expertise should be simple.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              FitnessXpods creates a central platform where people can explore
              fitness experts, discover their work, and learn from trusted
              voices across different areas of health and fitness.
            </p>
          </div>

          <div className="rounded-3xl border border-gray-100 bg-white p-9 shadow-sm md:p-12">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F0F7DF] text-3xl">
              🌍
            </div>

            <h3 className="text-2xl font-bold">
              A Global Fitness Network
            </h3>

            <p className="mt-4 leading-8 text-gray-600">
              Bringing professionals, knowledge, and audiences together
              through one accessible discovery platform.
            </p>

            <div className="mt-8 h-1.5 w-20 rounded-full bg-[#B5DE45]" />
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-[#91B82D]">
              WHAT WE DO
            </p>

            <h2 className="text-3xl font-extrabold md:text-4xl">
              Making Fitness Expertise Accessible
            </h2>

            <p className="mt-5 leading-7 text-gray-600">
              We connect people with the professionals, resources, and ideas
              that help move the fitness industry forward.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F0F7DF] text-3xl">
                  {feature.icon}
                </div>

                <p className="mb-3 text-sm font-bold text-[#91B82D]">
                  0{index + 1}
                </p>

                <h3 className="text-xl font-bold">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="bg-[#F7F9F5] px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-[#91B82D]">
            OUR APPROACH
          </p>

          <h2 className="text-3xl font-extrabold md:text-4xl">
            Built Around Knowledge, Connection, and Growth
          </h2>

          <p className="mt-6 leading-8 text-gray-600">
            We believe valuable fitness knowledge deserves greater visibility.
            Our platform focuses on making expertise easier to discover,
            helping professionals build their presence, and connecting
            audiences with meaningful information.
          </p>
        </div>
      </section>

   {/* CTA */}
<section className="px-6 py-20">
  <div className="mx-auto max-w-7xl rounded-3xl border border-gray-100 bg-[#F7F9F5] px-7 py-16 text-center md:px-16">

    <p className="mb-4 text-sm font-bold uppercase tracking-widest text-[#91B82D]">
      EXPLORE FITNESSXPODS
    </p>

    <h2 className="text-3xl font-extrabold text-[#14243A] md:text-4xl">
      Discover the People Shaping Fitness.
    </h2>

    <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-600">
      Explore fitness experts, discover valuable resources, and connect
      with the knowledge shaping the future of fitness.
    </p>

    <Link
      href="/experts"
      className="mt-8 inline-flex rounded-full bg-[#B5DE45] px-8 py-4 font-bold text-[#14243A] transition hover:bg-[#A3CF30]"
    >
      Explore Experts →
    </Link>

  </div>
</section>

    </main>
  );
}
