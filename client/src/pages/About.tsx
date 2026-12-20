
import { ArrowRight, Heart, Leaf, ShieldCheck, Truck } from "lucide-react";
import { Link } from "react-router-dom";

const values = [
  {
    icon: Heart,
    title: "Made with Passion",
    description:
      "We believe fashion is more than clothing. It is a way to express your personality and confidence.",
  },
  {
    icon: ShieldCheck,
    title: "Quality First",
    description:
      "Every piece is carefully selected to bring you quality, comfort, and timeless style.",
  },
  {
    icon: Leaf,
    title: "Thoughtful Choices",
    description:
      "We aim to make thoughtful fashion choices and create a better shopping experience.",
  },
  {
    icon: Truck,
    title: "Customer Focused",
    description:
      "From browsing to delivery, we want every part of your shopping journey to feel effortless.",
  },
];

function About() {
  return (
    <main className="bg-white text-gray-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#f5f2ed]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-24 lg:px-12">
          <div className="max-w-xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gray-500">
              Discover Fashion Vibe
            </p>

            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Fashion is more than what you wear.
              <span className="mt-2 block font-serif italic font-normal">
                It's who you are.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-7 text-gray-600 sm:text-base">
              Welcome to Fashion Vibe, where style meets comfort.
              We bring together modern trends and everyday essentials
              to help you express your unique personality.
            </p>

            <Link
              to="/products/filter"
              className="mt-8 inline-flex items-center gap-3 bg-black px-7 py-3.5 text-sm font-medium text-white transition hover:bg-gray-800"
            >
              Explore Collection
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85"
              alt="Fashion Vibe collection"
              className="h-[350px] w-full object-cover sm:h-[450px] lg:h-[520px]"
            />

            <div className="absolute -bottom-5 -left-3 bg-white px-5 py-4 shadow-lg sm:-left-6 sm:px-7">
              <p className="font-serif text-2xl italic">Be yourself.</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-gray-500">
                Wear your confidence
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-28 lg:px-12">
        <div className="order-2 md:order-1">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=85"
            alt="Fashion store interior"
            className="h-[320px] w-full object-cover sm:h-[430px]"
          />
        </div>

        <div className="order-1 md:order-2">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-400">
            Our Story
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
            A little passion.
            <br />
            A lot of style.
          </h2>

          <div className="mt-6 space-y-4 text-sm leading-7 text-gray-600 sm:text-base">
            <p>
              Fashion Vibe was created with one simple idea:
              everyone deserves to feel confident in what they wear.
            </p>

            <p>
              We believe great style should be accessible,
              comfortable, and personal. That's why we focus on
              bringing together pieces that fit your lifestyle
              and help you feel your best every day.
            </p>

            <p>
              Whether you're looking for everyday essentials
              or something special, we're here to help you
              find your own fashion vibe.
            </p>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-[#f7f7f5] px-5 py-20 sm:px-8 md:py-24 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-400">
              What We Believe
            </p>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Our Values
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-500">
              The things that inspire us to create a better
              fashion experience for everyone.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className="bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <Icon size={27} strokeWidth={1.5} />

                  <h3 className="mt-6 text-lg font-semibold">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-gray-500">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-5 py-20 text-center sm:px-8 md:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-400">
          Your Style Starts Here
        </p>

        <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold sm:text-5xl">
          Find your style.
          <span className="font-serif italic font-normal">
            {" "}Own your vibe.
          </span>
        </h2>

        <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-gray-500">
          Explore our latest collection and discover pieces
          that make you feel confident every day.
        </p>

        <Link
          to="/products/filter"
          className="mt-8 inline-flex items-center gap-3 bg-black px-8 py-4 text-sm font-medium text-white transition hover:bg-gray-800"
        >
          Shop Now <ArrowRight size={17} />
        </Link>
      </section>
    </main>
  );
}

export default About;
