'use client';

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import {Link} from "../../i18n/navigation";
import Image from "next/image";
import AOS from "aos";
import "aos/dist/aos.css";
import { Inter, Montserrat, Orbitron } from "next/font/google";
import LanguageSwitcher from "./components/LanguageSwitcher";

type Pixel = {
  width: number;
  height: number;
  left: number;
  top: number;
  duration: number;
  delay: number;
};

export default function Home() {
  // ref for navbar and mobile menu state
  const navbarRef = useRef<HTMLElement | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollY = useRef(0);
  const home = useTranslations("Home");
  const nav = useTranslations("Navbar");
  const t = useTranslations("TeamUpdates");
  const about = useTranslations("About");
  const vision = useTranslations("Vision");
  const contact = useTranslations("Contact");
  const footer = useTranslations("Footer");

  useEffect(() => {
  const shouldScroll = sessionStorage.getItem("scrollToContact");

  if (shouldScroll === "true") {
    sessionStorage.removeItem("scrollToContact");

    const timer = setTimeout(() => {
      const section = document.getElementById("contact");

      section?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 1100);

    return () => clearTimeout(timer);
  }
}, []);

const [pixels, setPixels] = useState<Pixel[]>([]);

useEffect(() => {
  const generatedPixels: Pixel[] = Array.from({ length: 1000 }, () => ({
    width: Math.random() * 4,
    height: Math.random() * 4,
    left: Math.random() * 100,
    top: Math.random() * -100,
    duration: Math.random() * 8 + 6,
    delay: Math.random() * 6,
  }));

  setPixels(generatedPixels);
}, []);
  
  useEffect(() => {
    // aos init
    AOS.init({ duration: 1000, once: true });

    // navbar scroll effect
    const handleScroll = () => {
      const el = navbarRef.current;
      if (!el) return;
      const currentY = window.scrollY;
      if (currentY > lastScrollY.current) {
        el.classList.add('opacity-0', '-translate-y-10');
        el.classList.remove('opacity-100', 'translate-y-0');
      } else {
        el.classList.remove('opacity-0', '-translate-y-10');
        el.classList.add('opacity-100', 'translate-y-0');
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  

  // simple toggle using state
  const toggleMenu = () => setMobileOpen((v) => !v);
type TeamUpdate = {
  date: string;
  title: string;
  description: string;
  image?: string; // optional image URL
};

const TEAM_UPDATES: TeamUpdate[] = [
  {
    date: "Sep 16, 2026",
    title: "SolidWorks Workshop for Beginners!",
    description:
      `Hey @channel, quick heads up on an upcoming opportunity!

Our next mechanical sub-team meeting is an intro SolidWorks technical workshop at the Galbraith ECF (GB144), on Friday, September 18th from 18:00-20:00.

This is designed for people with little to no SolidWorks experience, and you don't need to be in Mech or MechE to come. If you're on Business, Electrical, Aero, or any other subteam and any major, you're welcome. CAD is one of the most transferable skills you can pick up on a design team, and this is the easiest possible entry point for you to learn a new skill for your portfolio, resume, or any personal projects you may want to create!

Spots are limited by lab capacity and filling up fast, so please sign up here to reserve a guaranteed seat: https://forms.gle/iAPLw3bPE3ahbGCu7 We will be doing registration at the door, and there may be walk-in available on a FCFS basis if there are no-shows.

Workshop starts promptly at 18:15 so please be on time!

A few logistics:

ECF computers are available to run SolidWorks, so you can just show up
If you'd rather bring your own laptop, install Remote ECF beforehand (no VPN needed on UofT wifi), or install SolidWorks directly
Already comfortable with SolidWorks? Check out a challenge @Shafwat sent out in the #mechanical channel.


Feel free to bring a friend who's been thinking about joining UTWind as the event is open to all UofT students!

Questions? Message @Shafwat or @Teagan McKenzie!`,
  },
  {
    date: "Sep 9, 2026",
    title: "Start of Semester Kick Off Update",
 description: `Hi @everyone, thank you to those who were able to make it out to our kick-off event today!

If any of your friends want to join UTWind, as them to fill out the recruitment form in our Instagram BIO and we will send them a Slack Invite to this workspace!

Feel free to reach out to myself or any of the other leads if you have any questions and check our master schedule for events happening within UTWind. This spreadsheet will always contain most up-to-date information about event times and locations!

There will be more specific information for each sub-team in their own respective channels, so please join any that interest you!

Looking forward to working with everyone this design cycle!
`,
    //image: "/images/updates/blade-design.jpg",
  },
  {
  date: "Sep 6, 2026",
  title: "Welcome to the 2026–2027 UTWind Design Cycle!",
  description: `Hello @everyone! Welcome to the 2026–2027 UTWind Design Cycle!

We’re kicking things off with our Kick-Off Meeting on Wednesday, Sept 9th, 18:15-20:00 in the Myhal Arena. For new members, this is the best way to learn more about our sub-teams and decide which ones to join. For returning members, it’s a chance to reconnect and see what’s planned for the cycle.

For new members, to join a sub-team just click on channel(s) that correspond to the sub-teams of interest to you:

• #aerodynamics (Leads: @Alex Kim, @Glenn)

• #controls (Leads: @Wanning He, @Jacob Duplessis)

• #powersystems (Leads: @Alec MacGregor, @Deniz Kantar)

• #mechanical (Leads: @Teagan McKenzie, @Shafwat)

• #sustainability (Leads: @Stella Cook, @Pakhi)

• #business (Business Director: @Dhara Patel)

The sub-teams will have their first meetings after the kick-off. Check your respective channel(s) for details regarding when and where the weekly meetings will happen.

If you have any questions, feel free to contact anyone on the leadership team at anytime! Thanks everyone and looking forward to a successful design cycle!`,

  // image: "/images/updates/pet-bins.jpg",
},
  
  // Add more updates here
];
  const [activeIndex, setActiveIndex] = useState(0);

  const activeUpdate = TEAM_UPDATES[activeIndex]
  return (
    <main className="bg-gray-50 text-gray-800">

      {/* navbar */}
      <nav
        ref={navbarRef}
        id="navbar"
        className="bg-white shadow-md sticky top-0 z-50 transition-all duration-250"
      >
      <div className="flex justify-between items-center py-4 pl-4 pr-6">
        {/* logo */}
          <Link href="/" className="flex items-center space-x-2 flex-shrink-0">
            <Image
              src="/images/UTWIND Logo_Circular_without_LogoType_1 color.jpg"
              alt="UTWind Logo"
              width={40}
              height={40}
              className="h-10 w-auto"
              priority
            />
            <span className="text-2xl font-bold text-blue-900 font-prata font-extrabold">UTWind</span>
          </Link>

          {/* desktop links */}
          <div className="hidden md:flex space-x-6 items-center font-prata text-lg">
            <Link href="/" className="px-4 py-2 rounded-lg hover:bg-gray-200 transition">{nav("home")}</Link>
            <Link href="/competition" className="px-4 py-2 rounded-lg hover:bg-gray-200 transition">{nav("competition")}</Link>
            <Link href="/team" className="px-4 py-2 rounded-lg hover:bg-gray-200 transition">{nav("team")}</Link>
            <Link href="/projects" className="px-4 py-2 rounded-lg hover:bg-gray-200 transition">{nav("projects")}</Link>
            <Link href="/joinus" className="px-4 py-2 rounded-lg hover:bg-gray-200 transition">{nav("joinUs")}</Link>
            <Link href="/sponsors" className="px-4 py-2 rounded-lg hover:bg-gray-200 transition">{nav("sponsors")}</Link>
            <Link href="/gallery" className="px-4 py-2 rounded-lg hover:bg-gray-200 transition">{nav("gallery")}</Link>
            <Link href="/#contact" className="px-4 py-2 rounded-lg hover:bg-gray-200 transition">{nav("contact")}</Link>
          
            <LanguageSwitcher />

          </div>

          {/* mobile toggle */}
          <button
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="block md:hidden focus:outline-none"
          >
            <svg
              className={`h-8 w-8 text-gray-700 ${mobileOpen ? "hidden" : "block"}`}
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg
              className={`h-8 w-8 text-gray-700 ${mobileOpen ? "block" : "hidden"}`}
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* mobile dropdown */}
        <div className={`md:hidden flex-col items-center bg-white shadow-md space-y-4 py-4 font-prata ${mobileOpen ? "flex" : "hidden"}`}>
          <Link href="/" className="hover:text-blue-600 transition" onClick={() => setMobileOpen(false)}>{nav("home")}</Link>
          <Link href="/competition" className="hover:text-blue-600 transition" onClick={() => setMobileOpen(false)}>{nav("competition")}</Link>
          <Link href="/team" className="hover:text-blue-600 transition" onClick={() => setMobileOpen(false)}>{nav("team")}</Link>
          <Link href="/projects" className="hover:text-blue-600 transition" onClick={() => setMobileOpen(false)}>{nav("projects")}</Link>
          <Link href="/joinus" className="hover:text-blue-600 transition" onClick={() => setMobileOpen(false)}>{nav("joinUs")}</Link>
          <Link href="/sponsors" className="hover:text-blue-600 transition" onClick={() => setMobileOpen(false)}>{nav("sponsors")}</Link>
          <Link href="/gallery" className="hover:text-blue-600 transition" onClick={() => setMobileOpen(false)}>{nav("gallery")}</Link>
          <Link href="/#contact" className="hover:text-blue-600 transition" onClick={() => setMobileOpen(false)}>{nav("contact")}</Link>
          
          <LanguageSwitcher />
          
        </div>
    </nav>

{/* HERO + ABOUT + VISION */}
<div className="relative overflow-hidden">

  {/* Shared dark tint */}
  <div className="absolute inset-0 z-0 bg-black/30 pointer-events-none" />

  {/* Continuous falling pixels across all 3 sections */}
  <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
    {pixels.map((pixel, i) => (
      <span
        key={i}
        className="absolute block bg-white/70 animate-fall"
        style={{
          width: `${pixel.width}px`,
          height: `${pixel.height}px`,
          left: `${pixel.left}%`,
          top: `${pixel.top}%`,
          animationDuration: `${pixel.duration}s`,
          animationDelay: `${pixel.delay}s`,
        }}
      />
    ))}
  </div>

  {/* HERO */}
  <section className="relative h-screen flex items-center text-white bg-gradient-to-b from-blue-900 via-blue-600 to-sky-300">

  {/* Dark tint */}
  <div className="absolute inset-0 z-[5] bg-black/40 pointer-events-none" />

  {/* Animated turbine - ABOVE divider */}
  <div className="absolute inset-0 z-[8] flex items-center justify-center opacity-35 pointer-events-none overflow-hidden">
    <div className="relative w-full h-full">

      {/* Tower */}
      <div className="absolute left-1/2 top-[46%] w-8 h-[58vh] md:h-[65vh] bg-gradient-to-b from-white/80 to-white/30 -translate-x-1/2 rounded-t-md clip-tower" />

      {/* Rotor */}
      <div className="absolute left-1/2 top-[36%] w-[55vw] h-[55vw] max-w-[900px] max-h-[900px] min-w-[340px] min-h-[340px] -translate-x-1/2 -translate-y-1/2">
        <div className="relative w-full h-full animate-spin-slow">

          {/* Blade 1 */}
          <div className="turbine-blade absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full origin-bottom" />

          {/* Blade 2 */}
          <div className="turbine-blade absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full origin-bottom rotate-[120deg]" />

          {/* Blade 3 */}
          <div className="turbine-blade absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full origin-bottom rotate-[240deg]" />

          {/* Hub */}
          <div className="absolute left-1/2 top-1/2 w-20 h-20 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 z-10 shadow-xl border border-white/40" />

          {/* Center cap */}
          <div className="absolute left-1/2 top-1/2 w-8 h-8 bg-slate-200 rounded-full -translate-x-1/2 -translate-y-1/2 z-20" />

        </div>
      </div>

    </div>
  </div>
    {/* Hero text */}
    <div className="relative z-20 max-w-3xl px-8 md:px-16"
      data-aos="fade-up"
      data-aos-duration="1500"
      data-aos-delay="0"
    >
      
      <h1 className="text-8xl md:text-9xl font-prata font-extrabold">
        {home("title")}
      </h1>

      <h1 className="text-7xl md:text-7xl font-prata mt-4">
        {home("subtitle")}
      </h1>

      <p className="text-5xl md:text-3xl font-prata mt-6">
        {home("description")}
      </p>
    </div>

  </section>

<div className="relative z-[2] h-[2px] bg-white" />
  {/* ABOUT */}
<section
  id="About"
  className="relative text-white py-30 border-t border-white overflow-hidden"
>
  {/* Background picture */}
  <div
    className="absolute inset-0 bg-cover bg-center"
    style={{
      backgroundImage: "url('/images/2025-2026 Gallery/IMG_0471.JPG')",
      backgroundPosition: "center 70%",
      backgroundSize: "cover",
    }}
  />

  {/* Dark tint */}
  <div className="absolute inset-0 z-[5] bg-black/50 pointer-events-none" />

  {/* About content */}
  <div className="relative z-20 max-w-4xl mx-auto px-6 text-center">
    <h2 className="text-6xl font-unna mb-6">
      {about("title")}
    </h2>

    <h2 className="w-full text-xl mb-6 font-prata">
      {about("description")}
    </h2>

    <a
      href="/team"
      className="inline-block mt-8 bg-indigo-200 hover:bg-indigo-400 text-black font-semibold py-4 px-8 rounded-lg shadow-md text-lg transition duration-300"
    >
      {about("button")}
    </a>
  </div>
</section>

  {/* VISION */}
  <section
    id="vision"
    className="relative z-[1] bg-gradient-to-b from-white to-sky-200 text-white py-12"
  >
    
    {/* Extra local tint */}
    <div className="absolute inset-0 z-[5] bg-black/40 pointer-events-none" />


    <div className="relative z-20 max-w-2xl mx-auto px-6 text-center">
      <h2 className="text-6xl font-unna mb-6">
        {vision("title")}
      </h2>

      <p className="text-2xl italic leading-relaxed font-unna">
        &quot;{vision("description")}&quot;
      </p>
    </div>
  </section>

</div>
    <section
      id="contact"
      className="scroll-mt-24"
    >
      {/* Contact content */}
    </section>
      <section id="contact" className="py-20">
        <div className="max-w-6xl mx-auto px-6 font-prata">
          <h2 className="text-4xl font-bold text-gray-800 text-center mb-8">{contact("title")}</h2>
          <p className="text-center text-xl text-gray-700 max-w-2xl mx-auto mb-12">
            {contact("description")}
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="bg-white rounded-xl shadow-md p-8">
              <h3 className="text-2xl font-semibold text-indigo-700 mb-4">{contact("getInTouch")}</h3>
              <p className="text-gray-700 mb-2">
                <strong>{contact("email")}:</strong>{' '}
                <a href="mailto:contact@utwind.com" className="text-indigo-600 font-semibold hover:underline">
                  contact@utwind.com
                </a>
               <a
                  href="https://www.instagram.com/utwindclub/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-lg text-blue-700 font-semibold hover:text-blue-900 transition"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-7 h-7"
                  >
                    <path d="M7.75 2h8.5A5.76 5.76 0 0 1 22 7.75v8.5A5.76 5.76 0 0 1 16.25 22h-8.5A5.76 5.76 0 0 1 2 16.25v-8.5A5.76 5.76 0 0 1 7.75 2Zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5Zm8.75 2.25a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
                  </svg>

                  <span>@utwind</span>
                </a>
                <a
                href="https://ca.linkedin.com/company/utwind"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-lg text-blue-700 font-semibold hover:text-blue-900 transition"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-7 h-7"
                >
                  <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.95v5.66H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.32 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.1 20.45H3.54V9H7.1v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0z" />
                </svg>

                <span>UTWind LinkedIn</span>
              </a>
              </p>
              <p className="text-gray-700 mb-4 font-prata">
                <strong>Address:</strong><br />
                Myhal Centre for Engineering Innovation & Entrepreneurship<br />
                55 St George St, Toronto, ON M5S 0C9
              </p>
              <p className="text-gray-600 font-bold">
                {contact("closing")}
              </p>
            </div>

            <div className="rounded-xl overflow-hidden shadow-md">
              <iframe
                src="https://www.google.com/maps?q=Myhal+Centre+for+Engineering+Innovation+and+Entrepreneurship,+55+St+George+St,+Toronto,+ON+M5S+0C9&output=embed"
                width="100%"
                height="350"
                style={{ border: 0 }}
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
<footer className="bg-blue-100 py-10 mt-20">
  <div className="mx-auto max-w-7xl px-6">
    <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-8">
      
      {/* Left: Logo */}
      <div className="flex justify-center md:justify-start">
        <Image
          src="/images/Utwind footer logo.png"
          alt="UTWind Logo"
          width={200}
          height={200}
          className="h-16 w-auto object-contain"
          quality={100}
          unoptimized
        />
      </div>

      {/* Middle: Contact links */}
      <div className="flex flex-col items-center text-center">
        <h3 className="text-lg font-bold text-black mb-3 font-prata">
          {footer("contactUs")}
        </h3>

        <div className="flex flex-col gap-2 text-black font-prata">
          <a
            href="mailto:contact@utwind.com"
            className="hover:text-blue-700 transition"
          >
            <span className="font-semibold font-prata">{footer("generalInquiries")}</span>{" "}
            contact@utwind.com
          </a>

          <a
            href="mailto:sponsorships@utwind.skule.ca"
            className="hover:text-blue-700 transition"
          >
            <span className="font-semibold font-prata">{footer("sponsorships")}</span>{" "}
            sponsorships@utwind.skule.ca
          </a>

          <a
            href="mailto:operations@utwind.skule.ca"
            className="hover:text-blue-700 transition"
          >
            <span className="font-semibold font-prata">{footer("operations")}</span>{" "}
            operations@utwind.skule.ca
          </a>
        </div>

        {/* Social icons */}
        <div className="flex items-center justify-center gap-4 mt-5">
          <a
            href="https://www.instagram.com/utwindclub/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="UTWind Instagram"
            className="text-black hover:text-blue-700 transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-7 h-7"
            >
              <path d="M7.75 2h8.5A5.76 5.76 0 0 1 22 7.75v8.5A5.76 5.76 0 0 1 16.25 22h-8.5A5.76 5.76 0 0 1 2 16.25v-8.5A5.76 5.76 0 0 1 7.75 2Zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5Zm8.75 2.25a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
            </svg>
          </a>

          <a
            href="https://ca.linkedin.com/company/utwind"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="UTWind LinkedIn"
            className="text-black hover:text-blue-700 transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-7 h-7"
            >
              <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.95v5.66H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.32 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.1 20.45H3.54V9H7.1v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0z" />
            </svg>
          </a>
        </div>
      </div>

      {/* Right: Copyright */}
      <div className="flex justify-center md:justify-end">
        <p className="text-sm text-black font-prata">
          &copy; {new Date().getFullYear()} UTWind. {footer("rightsReserved")}
        </p>
      </div>
    </div>
  </div>
</footer>


      
    </main>
  );
}
