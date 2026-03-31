export default function Skills() {

  const skillCategories = [
    {
      title: "Frontend",
      skills: ["HTML", "CSS", "JavaScript", "React","Tailwind CSS"]
    },
    {
      title: "Backend",
      skills: ["Python", "SQL"]
    },
    {
      title: "Embedded & IoT",
      skills: ["Embedded C", "IoT"]
    }
  ];

  return (
    <section id="skills" className="py-12 px-6 bg-black text-white scroll-mt-6">

      <h2 className="text-3xl font-bold mb-10">
        Skills
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        {skillCategories.map((category, index) => (
          <div
            key={index}
            className="border border-purple-500 rounded-lg p-6"
          >
            
           
            <h3 className="text-xl font-semibold text-purple-400 mb-4">
              {category.title}
            </h3>

            
            <div className="flex flex-wrap gap-3">

              {category.skills.map((skill, i) => (
                <div
                  key={i}
                  className="px-4 py-1 border border-purple-400 rounded-full text-sm
                             hover:bg-purple-500 hover:text-black transition"
                >
                  {skill}
                </div>
              ))}

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}