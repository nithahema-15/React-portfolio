export default function Nav() {
  const scrollTo = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed w-full flex justify-between items-center px-8 py-4 bg-black text-white z-50 shadow-md">
      
      <div className="flex items-center gap-3">

        <img
          src="/profile.jpg"
          alt="logo"
          className="w-8 h-8 object-contain border-2 border-purple-500 rounded-full"
        />
        <h1 className="text-purple-500 font-bold text-xl">Portfolio</h1>
      </div>



      <ul className="flex gap-6 cursor-pointer">
        <li onClick={() => scrollTo("home")}>Home</li>
        <li onClick={() => scrollTo("about")}>About</li>
        <li onClick={() => scrollTo("skills")}>Skills</li>
        <li onClick={() => scrollTo("projects")}>Projects</li>
        <li onClick={() => scrollTo("contact")}>Contact</li>
      </ul>
    </nav>
  );
}