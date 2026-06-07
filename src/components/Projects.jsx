import { motion } from "framer-motion";

function Projects() {
  const projects = [
    {
      title: "Weather App",
      tech: "HTML, CSS, JavaScript, OpenWeather API",
      desc: "Displays real-time weather information for any city using API integration.",
      image: "/weather-app.jpeg",
    },
    {
      title: "Student Database Management System",
      tech: "Python, MySQL",
      desc: "CRUD application to store, update, retrieve and delete student records.",
      image: "/student-dbms.jpeg",
    },
    {
      title: "Fire Alarm System",
      tech: "IR Sensor, Buzzer",
      desc: "Detects fire and triggers an alarm for safety monitoring.",
      image: "/fire-alarm.jpeg",
    },
  ];

  return (
    <section
      id="projects"
      className="bg-slate-950 text-white py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-12 text-purple-400">
          Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{
                scale: 1.05,
                y: -10,
              }}
              transition={{ duration: 0.3 }}
              className="bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-purple-500/40 hover:shadow-2xl"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-56 object-cover"
              />

              <div className="p-6">

                <h3 className="text-2xl font-bold mb-3">
                  {project.title}
                </h3>

                <p className="text-purple-400 mb-3 font-medium">
                  {project.tech}
                </p>

                <p className="text-gray-300 leading-relaxed">
                  {project.desc}
                </p>

              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;