

import { useState, type FormEvent } from "react";
import {
  
  Mail,
  ArrowRight,
  MapPin,
  Phone,
  Send,
  MessageCircleQuestionMark,
} from "lucide-react";

function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim()) {
      setMessage("Please enter your email address.");
      return;
    }

    // Connect your newsletter API/backend here.
    setMessage("Newsletter subscription needs to be connected to a backend.");
  };

  return (
    <footer className="mt-16 bg-gray-950 text-gray-300">

      {/* Main Footer */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:gap-12 lg:py-16">

        {/* 1. Brand */}
        <div>
          <a
            href="/"
            className="inline-block text-2xl font-extrabold tracking-wider text-white sm:text-3xl"
          >
            FASHION <span className="text-orange-500">VIBE</span>
          </a>

          <p className="mt-4 max-w-sm text-sm leading-7 text-gray-400">
            Discover your style with Fashion Vibe.
            Explore the latest trends, timeless essentials,
            and fashion pieces made for your everyday life.
          </p>

          {/* Social Media */}
          <div className="mt-6 flex items-center gap-3">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="rounded-full border border-gray-700 p-2.5 transition hover:border-orange-500 hover:bg-orange-500 hover:text-white"
            >
              <Mail size={18} />
            </a>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="rounded-full border border-gray-700 p-2.5 transition hover:border-orange-500 hover:bg-orange-500 hover:text-white"
            >
              <Send size={18} />
            </a>

            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="rounded-full border border-gray-700 p-2.5 transition hover:border-orange-500 hover:bg-orange-500 hover:text-white"
            >
              <MessageCircleQuestionMark size={18} />
            </a>
          </div>
        </div>

        {/* 2. Quick Links */}
        <div>
          <h3 className="mb-5 text-lg font-bold text-white">
            Quick Links
          </h3>

          <ul className="space-y-3 text-sm">
            <li>
              <a href="/" className="transition hover:text-orange-500">
                Home
              </a>
            </li>
            <li>
              <a href="/products" className="transition hover:text-orange-500">
                Shop All
              </a>
            </li>
            <li>
              <a href="/new-arrivals" className="transition hover:text-orange-500">
                New Arrivals
              </a>
            </li>
            <li>
              <a href="/categories" className="transition hover:text-orange-500">
                Categories
              </a>
            </li>
            <li>
              <a href="/about" className="transition hover:text-orange-500">
                About Us
              </a>
            </li>
            <li>
              <a href="/contact" className="transition hover:text-orange-500">
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        {/* 3. Customer Service */}
        <div>
          <h3 className="mb-5 text-lg font-bold text-white">
            Customer Service
          </h3>

          <ul className="space-y-3 text-sm">
            <li>
              <a href="/faq" className="transition hover:text-orange-500">
                FAQs
              </a>
            </li>
            <li>
              <a href="/shipping" className="transition hover:text-orange-500">
                Shipping Information
              </a>
            </li>
            <li>
              <a href="/returns" className="transition hover:text-orange-500">
                Returns & Exchanges
              </a>
            </li>
            <li>
              <a href="/privacy-policy" className="transition hover:text-orange-500">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="/terms" className="transition hover:text-orange-500">
                Terms & Conditions
              </a>
            </li>
          </ul>

          <div className="mt-6 space-y-3 text-sm text-gray-400">
            <p className="flex items-start gap-3">
              <Mail size={17} className="mt-0.5 shrink-0 text-orange-500" />
              <a
                href="mailto:support@fashionvibe.com"
                className="break-all transition hover:text-orange-500"
              >
                support@fashionvibe.com
              </a>
            </p>

            <p className="flex items-start gap-3">
              <Phone size={17} className="mt-0.5 shrink-0 text-orange-500" />
              <span>Contact our support team</span>
            </p>

            <p className="flex items-start gap-3">
              <MapPin size={17} className="mt-0.5 shrink-0 text-orange-500" />
              <span>Myanmar</span>
            </p>
          </div>
        </div>

        {/* 4. Newsletter */}
        <div>
          <h3 className="mb-4 text-lg font-bold text-white">
            Stay Updated
          </h3>

          <p className="mb-5 text-sm leading-6 text-gray-400">
            Subscribe to receive updates about new arrivals,
            special offers, and the latest fashion trends.
          </p>

          <form onSubmit={handleSubscribe} className="space-y-3">
            <label htmlFor="footer-email" className="sr-only">
              Email address
            </label>

            <input
              id="footer-email"
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setMessage("");
              }}
              placeholder="Enter your email"
              required
              className="w-full rounded-lg border border-gray-700 bg-gray-900 px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
            />

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950"
            >
              Subscribe
              <ArrowRight size={17} />
            </button>

            {message && (
              <p role="status" aria-live="polite" className="text-xs leading-5 text-orange-300">
                {message}
              </p>
            )}
          </form>

          <p className="mt-3 text-xs leading-5 text-gray-500">
            Stay connected with Fashion Vibe for the latest updates.
          </p>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-5 text-center text-xs text-gray-500 sm:px-8 md:flex-row md:text-left">
          <p>
            &copy; 2026 Fashion Vibe.
            All rights reserved.
          </p>

          <p>
            Designed with <span className="text-orange-500">♥</span> for fashion lovers.
          </p>
        </div>
      </div>

    </footer>
  );
}

export default Footer;
