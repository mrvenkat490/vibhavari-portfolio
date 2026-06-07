import { motion } from "framer-motion";

function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6"
    >
      <motion.div
        className="max-w-5xl text-center"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-5xl font-bold mb-8 text-purple-400">
          About Me
        </h2>

        <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-xl">
          <p className="text-lg text-gray-300 leading-relaxed">
            I am Goli Vibhavari, a Final Year B.Tech student in
            Electronics and Communication Engineering. I have a strong
            interest in Python Programming, Web Development, and
            Electronics Projects.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mt-12">
          <motion.div whileHover={{ scale: 1.05 }} className="bg-slate-800 p-6 rounded-2xl">
            <h3 className="text-3xl font-bold text-purple-400">🎓</h3>
            <p className="mt-3 text-gray-300">Final Year Student</p>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} className="bg-slate-800 p-6 rounded-2xl">
            <h3 className="text-3xl font-bold text-purple-400">💻</h3>
            <p className="mt-3 text-gray-300">3+ Projects</p>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} className="bg-slate-800 p-6 rounded-2xl">
            <h3 className="text-3xl font-bold text-purple-400">🐍</h3>
            <p className="mt-3 text-gray-300">Python Enthusiast</p>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} className="bg-slate-800 p-6 rounded-2xl">
            <h3 className="text-3xl font-bold text-purple-400">🚀</h3>
            <p className="mt-3 text-gray-300">Quick Learner</p>
          </motion.div>
        </div>

      </motion.div>
    </section>
  );
}

export default About;