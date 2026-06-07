import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="min-h-screen pt-24 bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 text-white flex items-center justify-center px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h3 className="text-purple-400 text-xl mb-2">
            Hello, I'm
          </h3>

          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            Goli Vibhavari
          </h1>

          <p className="text-2xl text-gray-300 mb-6">
            Final Year B.Tech ECE Student
          </p>

          <p className="text-gray-400 leading-relaxed max-w-lg">
            Passionate about Python Programming, Web Development,
            and Electronics. I enjoy building innovative projects,
            solving real-world problems, and continuously learning
            new technologies.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">

            <a
              href="/resume.pdf"
              download
              className="bg-purple-600 px-6 py-3 rounded-lg hover:bg-purple-700 transition duration-300"
            >
              Download Resume
            </a>

            <a
              href="#contact"
              className="border border-purple-500 px-6 py-3 rounded-lg hover:bg-purple-600 transition duration-300"
            >
              Contact Me
            </a>

          </div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <img
            src="/profile.png"
            alt="Vibhavari"
            className="w-72 h-72 md:w-96 md:h-96 rounded-full object-cover border-4 border-purple-500 shadow-2xl hover:scale-105 transition duration-300"
          />
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;