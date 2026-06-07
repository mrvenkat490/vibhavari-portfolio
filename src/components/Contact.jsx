function Contact() {
  return (
    <section
      id="contact"
      className="bg-slate-950 text-white py-24 px-6"
    >
      <div className="max-w-4xl mx-auto text-center">

        <h2 className="text-5xl font-bold text-purple-400 mb-8">
          Contact Me
        </h2>

        <p className="text-gray-400 mb-12">
          Feel free to reach out for opportunities,
          collaborations, or just to connect.
        </p>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-slate-800 p-6 rounded-2xl">
            <h3 className="text-xl font-semibold text-purple-400 mb-2">
              Email
            </h3>

            <p className="text-gray-300 break-all">
              golivibhavarigoli@gmail.com
            </p>
          </div>

          <div className="bg-slate-800 p-6 rounded-2xl">
            <h3 className="text-xl font-semibold text-purple-400 mb-2">
              Location
            </h3>

            <p className="text-gray-300">
              Markapur, Andhra Pradesh
            </p>
          </div>

          <div className="bg-slate-800 p-6 rounded-2xl">
            <h3 className="text-xl font-semibold text-purple-400 mb-2">
              Education
            </h3>

            <p className="text-gray-300">
              Final Year B.Tech (ECE)
            </p>
          </div>

        </div>

        <div className="mt-12 flex justify-center gap-4 flex-wrap">

          <a
            href="mailto:golivibhavarigoli@gmail.com"
            className="bg-purple-600 px-6 py-3 rounded-lg hover:bg-purple-700 transition"
          >
            Send Email
          </a>

          <a
            href="#"
            className="border border-purple-500 px-6 py-3 rounded-lg hover:bg-purple-600 transition"
          >
            LinkedIn
          </a>

          <a
            href="#"
            className="border border-purple-500 px-6 py-3 rounded-lg hover:bg-purple-600 transition"
          >
            GitHub
          </a>

        </div>

      </div>
    </section>
  );
}

export default Contact;