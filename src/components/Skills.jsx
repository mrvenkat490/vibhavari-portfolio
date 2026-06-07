function Skills() {
  const skills = [
    "Python",
    "C",
    "HTML",
    "CSS",
    "JavaScript",
    "MySQL",
    "Git",
    "GitHub",
    "VS Code",
    "MATLAB",
    "Multisim",
    "Xilinx Vivado",
  ];

  return (
    <section
      id="skills"
      className="bg-slate-900 text-white py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-12 text-purple-400">
          Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-slate-800 p-6 rounded-xl text-center hover:bg-purple-600 transition duration-300 cursor-pointer"
            >
              <h3 className="font-semibold text-lg">
                {skill}
              </h3>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;