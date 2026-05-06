export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-md text-white">

      <div className="flex justify-between items-center px-6 md:px-10 py-5">

        {/* Logo */}
        <h1 className="text-4xl font-extrabold tracking-wide">
          ABC Builders
        </h1>

        {/* Navigation Links */}
        <ul className="hidden md:flex gap-10 text-xl font-medium">

          <li>
            <a
              href="#home"
              className="hover:text-orange-400 transition duration-300"
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#services"
              className="hover:text-orange-400 transition duration-300"
            >
              Services
            </a>
          </li>

          <li>
            <a
              href="#projects"
              className="hover:text-orange-400 transition duration-300"
            >
              Projects
            </a>
          </li>

          <li>
            <a
              href="#about"
              className="hover:text-orange-400 transition duration-300"
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="hover:text-orange-400 transition duration-300"
            >
              Contact
            </a>
          </li>

        </ul>

      </div>

    </nav>
  );
}