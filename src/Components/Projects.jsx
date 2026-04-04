export default function Projects() {
  const projectData = [
    {
      title: "Login Page",
      desc: "Simple login UI built using HTML & CSS.",
      tech: ["HTML", "CSS"],
      code: "https://github.com/nithahema-15/Login-Page.git",
      output:"https://login-page-eight-olive.vercel.app/",
      image: "/login.jpeg",

    },
    {
      title: "Advertisement Page",
      desc: "Creative landing page design.",
      tech: ["HTML", "CSS"],
      code: "https://github.com/nithahema-15/Advertisement.git",
      output:"https://vercel.com/nithahema-15s-projects/ad-s",
      image: "/advertisement.jpeg",
    },
    {
      title: "Question Bot",
      desc: "Basic quiz app using JavaScript.",
      tech: ["HTML", "CSS", "JS"],
      code: "https://github.com/nithahema-15/Question-Bot.git",
      output:"https://question-bot-kappa.vercel.app/",
      image: "/questionbot.jpeg",
    },
    {
      title:"Instagram Clone" ,
      desc: "Instagram clone built with React and Tailwind CSS.",
      tech: ["React", "Tailwind CSS","Vite"],
      code: "https://github.com/nithahema-15/insta",
      output:"https://insta-kappa-three.vercel.app/",
      image: "/image.png",
    },
    
  ];

  return (
    <section id="projects" className=" px-10 py-12 scroll-mt-6">
      <h2 className="text-3xl font-bold">My Projects</h2> 

      <div className="grid md:grid-cols-3 gap-8 mt-12">
        {projectData.map((project, index) => (
          <div
            key={index}
            className="bg-white/5 border border-purple-500/20 rounded-xl overflow-hidden hover:shadow-lg transition"
          >
            <a href={project.output} target="_blank"><img
              src={project.image}
              alt={project.title}
        
              className="h-48 w-full object-cover"
            />
            </a>

            <div className="p-5">
              <h3 className="text-xl font-semibold">
                {project.title}
              </h3>

              <p className="text-gray-400 mt-2 text-sm">
                {project.desc}
              </p>

              <div className="flex flex-wrap gap-2 mt-3">
                {project.tech.map((t, i) => (
                  <span
                    key={i}
                    className="text-xs px-3 py-1 border border-purple-500 rounded-full text-purple-400"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <a
                href={project.code}
                target="_blank"
                rel="noopener noreferrer"
                className="block mt-5 text-center bg-purple-500 py-2 rounded hover:bg-purple-600 transition"
              >
                View Code
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}