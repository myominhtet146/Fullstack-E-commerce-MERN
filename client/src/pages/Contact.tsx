
import { useState } from "react";
import {
  Mail,
  MapPin,
  Phone,
  Clock,
  Send,
} from "lucide-react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

  };

   const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10";

  const contactInfo = [
    {
      icon: MapPin,
      title: "Our Location",
      value: "Yangon, Myanmar",
    },
    {
      icon: Phone,
      title: "Phone Number",
      value: "+95 9 123 456 789",
    },
    {
      icon: Mail,
      title: "Email Address",
      value: "fashion-vibe@example.com",
    },
    {
      icon: Clock,
      title: "Working Hours",
      value: "Mon - Sat, 9:00 AM - 6:00 PM",
    },
  ];

  return (
    
    <main className="min-h-screen bg-white text-gray-900">
      {/* Hero */}
      <section className="bg-[#f5f2ed] px-5 py-16 text-center sm:px-8 md:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-500">
          We'd Love to Hear From You
        </p>

        <h1 className="mt-4 text-4xl font-bold sm:text-5xl">
          Get in <span className="font-serif italic font-normal">Touch.</span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
          Have a question about your order, our products, or anything else?
          Our team is here to help you.
        </p>
      </section>

      {/* Contact Content */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[0.8fr_1.2fr] md:py-24 lg:px-12">
        {/* Contact Information */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-400">
            Contact Information
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
            Let's talk about
            <br />
            <span className="font-serif italic font-normal">
              your style.
            </span>
          </h2>

          <p className="mt-5 max-w-md text-sm leading-7 text-gray-500">
            We're always happy to help. Reach out to us through
            any of the following channels.
          </p>

          <div className="mt-9 space-y-7">
            {contactInfo.map((info) => {
              const Icon = info.icon;

              return (
                <div key={info.title} className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#f5f2ed] rounded-2xl">
                    <Icon size={19} strokeWidth={1.5} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold">
                      {info.title}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      {info.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Contact Form */}
        <div className="border border-gray-200 bg-white p-5 shadow-sm sm:p-8 lg:p-10 rounded-2xl">
          <h2 className="text-2xl font-bold">
            Send us a message
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Fill out the form below and we'll get back to you.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium"
                >
                  Your Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className={`${inputClass} border-red-500 focus:border-red-500 focus:ring-red-500/10 rounded-xl`}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className={`${inputClass} border-red-500 focus:border-red-500 focus:ring-red-500/10 rounded-xl`}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="subject"
                className="mb-2 block text-sm font-medium"
              >
                Subject
              </label>

              <input
                id="subject"
                name="subject"
                type="text"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder="What is this about?"
                className={`${inputClass} border-red-500 focus:border-red-500 focus:ring-red-500/10 rounded-xl`}
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium"
              >
                Your Message
              </label>

              <textarea
                id="message"
                name="message"
                required
                rows={6}
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                className={`${inputClass} border-red-500 focus:border-red-500 focus:ring-red-500/10 rounded-xl`}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-3 bg-black px-6 py-4 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto rounded-lg"
            >
              <Send size={16} />
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Bottom Banner */}
      <section className="bg-[#f7f7f5] px-5 py-14 text-center">
        <h2 className="text-2xl font-bold sm:text-3xl">
          Your satisfaction is our priority.
        </h2>

        <p className="mt-3 text-sm text-gray-500">
          Thank you for choosing Fashion Vibe.
        </p>
      </section>
    </main>
  );
}

export default Contact;
