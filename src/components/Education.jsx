function Education() {
  const education = [
    {
      year: "2023 - Present",
      title: "B.Tech - Electronics & Communication Engineering",
      college: "Krishna Chaithanya Institute of Technology & Sciences",
      score: "CGPA: 8.3",
    },
    {
      year: "2021 - 2023",
      title: "Intermediate (MPC)",
      college: "AP Model College",
      score: "Percentage: 80%",
    },
    {
      year: "2020 - 2021",
      title: "SSC",
      college: "AP Model School",
      score: "Percentage: 93%",
    },
  ];

  return (
    <section
      id="education"
      className="bg-slate-900 text-white py-24 px-6"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl font-bold text-center text-purple-400 mb-12">
          Education
        </h2>

        <div className="space-y-8">
          {education.map((item, index) => (
            <div
              key={index}
              className="bg-slate-800 p-6 rounded-2xl border-l-4 border-purple-500 hover:scale-105 transition duration-300"
            >
              <p className="text-purple-400 font-semibold">
                {item.year}
              </p>

              <h3 className="text-2xl font-bold mt-2">
                {item.title}
              </h3>

              <p className="text-gray-300 mt-2">
                {item.college}
              </p>

              <p className="text-gray-400 mt-1">
                {item.score}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;