function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-slate-950/80 backdrop-blur-md text-white z-50 border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        {/* Logo */}
        <a
          href="#"
          className="text-3xl font-bold text-purple-400"
        >
          VG
        </a>

        {/* Menu */}
        <ul className="hidden md:flex gap-8 font-medium">

          <li>
            <a
              href="#about"
              className="hover:text-purple-400 transition"
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#skills"
              className="hover:text-purple-400 transition"
            >
              Skills
            </a>
          </li>

          <li>
            <a
              href="#projects"
              className="hover:text-purple-400 transition"
            >
              Projects
            </a>
          </li>

          <li>
            <a
              href="#education"
              className="hover:text-purple-400 transition"
            >
              Education
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="hover:text-purple-400 transition"
            >
              Contact
            </a>
          </li>

        </ul>

      </div>
    </nav>
  );
}

export default Navbar;