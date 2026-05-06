import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
      <main
        id="home"
        className="relative min-h-screen bg-cover bg-center flex justify-center items-center"
        style={{
          backgroundImage: "url('/image/hero.jpg')",
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-6">

          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
            Build Your <br /> Dream Home
          </h1>

          <p className="mt-6 text-2xl md:text-5xl text-gray-200">
            Premium Construction & Interior Solutions
          </p>

          <button className="mt-10 bg-orange-500 hover:bg-orange-600 transition duration-300 px-8 py-4 rounded-lg text-xl text-white shadow-lg">
            Explore Projects
          </button>

        </div>
      </main>

      {/* SERVICES SECTION */}
      <section
        id="services"
        className="bg-white py-20 px-6 md:px-10"
      >

        <h2 className="text-5xl font-bold text-center text-black">
          Our Services
        </h2>

        <p className="text-center text-gray-500 mt-4 text-xl">
          We provide high-quality construction and interior services.
        </p>

        <div className="grid md:grid-cols-3 gap-10 mt-16">

          {/* Card 1 */}
          <div className="bg-gray-100 p-8 rounded-2xl shadow-lg hover:scale-105 transition duration-300">

            <h3 className="text-3xl font-bold text-orange-500">
              Residential Construction
            </h3>

            <p className="mt-4 text-gray-700">
              Premium villas, apartments, and modern homes built with quality.
            </p>

          </div>

          {/* Card 2 */}
          <div className="bg-gray-100 p-8 rounded-2xl shadow-lg hover:scale-105 transition duration-300">

            <h3 className="text-3xl font-bold text-orange-500">
              Interior Design
            </h3>

            <p className="mt-4 text-gray-700">
              Luxury interiors designed for comfort, elegance, and functionality.
            </p>

          </div>

          {/* Card 3 */}
          <div className="bg-gray-100 p-8 rounded-2xl shadow-lg hover:scale-105 transition duration-300">

            <h3 className="text-3xl font-bold text-orange-500">
              Commercial Projects
            </h3>

            <p className="mt-4 text-gray-700">
              Office spaces, showrooms, and commercial buildings with modern architecture.
            </p>

          </div>

        </div>

      </section>

      {/* PROJECTS SECTION */}
      <section
        id="projects"
        className="bg-black text-white py-24 px-6 md:px-10"
      >

        <h2 className="text-5xl font-bold text-center">
          Featured Projects
        </h2>

        <p className="text-center text-gray-400 mt-4 text-xl">
          Explore some of our premium construction projects
        </p>

        <div className="grid md:grid-cols-3 gap-10 mt-16">

          {/* Project Card 1 */}
          <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition duration-300">

            <img
              src="/image/hero.jpg"
              alt="Luxury Villa"
              className="w-full h-64 object-cover"
            />

            <div className="p-6">

              <h3 className="text-3xl font-bold">
                Luxury Villa
              </h3>

              <p className="mt-4 text-gray-400">
                Premium villa construction with modern architecture and interiors.
              </p>

            </div>

          </div>

          {/* Project Card 2 */}
          <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition duration-300">

            <img
              src="/image/hero.jpg"
              alt="Commercial Complex"
              className="w-full h-64 object-cover"
            />

            <div className="p-6">

              <h3 className="text-3xl font-bold">
                Commercial Complex
              </h3>

              <p className="mt-4 text-gray-400">
                Modern office and commercial buildings designed for businesses.
              </p>

            </div>

          </div>

          {/* Project Card 3 */}
          <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition duration-300">

            <img
              src="/image/hero.jpg"
              alt="Apartment Interior"
              className="w-full h-64 object-cover"
            />

            <div className="p-6">

              <h3 className="text-3xl font-bold">
                Apartment Interior
              </h3>

              <p className="mt-4 text-gray-400">
                Elegant interior solutions for premium apartments and homes.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ABOUT SECTION */}
      <section
  id="about"
  className="bg-white py-24 px-10"
>

        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <div>

            <h2 className="text-5xl font-bold text-black">
              About ABC Builders
            </h2>

            <p className="mt-8 text-xl text-gray-600 leading-9">
              ABC Builders is a premium construction and interior company
              delivering high-quality residential and commercial projects
              across Chennai.

              We focus on modern architecture, elegant interiors,
              on-time delivery, and customer satisfaction.
            </p>

            <button className="mt-10 bg-orange-500 hover:bg-orange-600 transition duration-300 px-8 py-4 rounded-lg text-xl text-white shadow-lg">
              Learn More
            </button>

          </div>

          {/* Right Image */}
          <div>

            <img
              src="/image/hero.jpg"
              alt="About Us"
              className="rounded-3xl shadow-2xl"
            />

          </div>

        </div>

      </section>

{/* CONTACT SECTION */}
<section
  id="contact"
  className="bg-gray-100 py-24 px-6 md:px-10"
>

  <h2 className="text-4xl md:text-5xl font-bold text-center text-black">
    Contact Us
  </h2>

  <p className="text-center text-gray-600 mt-4 text-xl">
    Let’s build your dream project together
  </p>

  <div className="max-w-4xl mx-auto mt-16 bg-white p-10 rounded-3xl shadow-2xl">

    <form className="flex flex-col gap-6">

      <input
        type="text"
        placeholder="Your Name"
        className="border border-gray-300 p-4 rounded-lg text-black"
      />

      <input
        type="email"
        placeholder="Your Email"
        className="border border-gray-300 p-4 rounded-lg text-black"
      />

      <input
        type="text"
        placeholder="Phone Number"
        className="border border-gray-300 p-4 rounded-lg text-black"
      />

      <textarea
        rows={6}
        placeholder="Your Message"
        className="border border-gray-300 p-4 rounded-lg text-black"
      ></textarea>

      <button
        className="bg-orange-500 hover:bg-orange-600 transition duration-300 text-white py-4 rounded-lg text-xl shadow-lg"
      >
        Send Message
      </button>

    </form>

  </div>

</section>

{/* FOOTER */}
<footer className="bg-black text-white py-10 px-10">

  <div className="flex flex-col md:flex-row justify-between items-center gap-6">

    <div>

      <h2 className="text-3xl font-bold">
        ABC Builders
      </h2>

      <p className="text-gray-400 mt-2">
        Premium Construction & Interior Solutions
      </p>

    </div>

    <div className="flex gap-8 text-lg">

      <a href="#home" className="hover:text-orange-400">
        Home
      </a>

      <a href="#services" className="hover:text-orange-400">
        Services
      </a>

      <a href="#projects" className="hover:text-orange-400">
        Projects
      </a>

      <a href="#contact" className="hover:text-orange-400">
        Contact
      </a>

    </div>

  </div>

  <div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-500">

    © 2026 ABC Builders. All rights reserved.

  </div>

</footer>
    </>
  );
}