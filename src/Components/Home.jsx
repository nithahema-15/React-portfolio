export default function Home() {
  const scrollTo = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center items-center text-center px-6 py-20 "
    >
      <h1 className="text-5xl font-bold">
        Hi, I'm <span className="text-purple-500">Nitha</span>
      </h1>

      <p className="mt-4 text-2xl">AI Developer</p>

      <p className="mt-6 max-w-2xl text-gray-300">
        AI Developer passionate about building intelligent systems that bridge
        data and decision-making. Skilled in machine learning, deep learning,
        and modern web technologies.
      </p>

      <div className="flex gap-4 mt-8">
        <button
          onClick={() => scrollTo("projects")}
          className="px-6 py-3 border border-purple-500 rounded bg-purple-500 hover:bg-black transition font-bold"
        >
          View My Work
        </button>

        <button
          onClick={() => scrollTo("contact")}
          className="px-6 py-3 border border-purple-500 rounded bg-purple-500 hover:bg-black transition font-bold"
        >
          Get In Touch
        </button>
      </div>
    </section>
  );
}