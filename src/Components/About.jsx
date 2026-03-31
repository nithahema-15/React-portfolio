export default function About() {
  return (
    <section
      id="about"
      className=" flex flex-col md:flex-row items-center justify-center px-10 py-12 scroll-mt-10 "
    >
      <div className="md:w-1/2">
        <h1 className="text-3xl font-bold">About Me</h1>

        <p className="mt-4 text-gray-300 text-justify indent">
                 I am an AI Development Intern with a strong foundation in web and
          software technologies. I work with HTML, CSS, JavaScript, React,
          Python, and SQL to build dynamic applications and solve real-world
          problems. Focused on developing innovative solutions that bridge the gap between data and decision-making. Enjoys working on real-time projects, continuously learning new technologies, and applying them to solve practical problems efficiently.I enjoy exploring new technologies, especially in the fields of AI, IoT, and automation, and continuously improve my skills by building practical projects. My goal is to become a skilled software developer who can contribute to innovative and meaningful products. </p>
       
      </div>

      <div className="md:w-1/2 flex justify-center">
        <img
          src="/nitha.jpeg"
          alt="profile"
          className="w-72 h-72 object-cover rounded-lg border-4 border-purple-500"
      
        />
      </div>
    </section>
  );
}