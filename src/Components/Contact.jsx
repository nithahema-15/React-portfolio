import { Download } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { SiVercel } from "react-icons/si";
export default function Contact() {
  return (
    <section
      id="contact"
      className="px-10 py-12 flex flex-col md:flex-row items-center justify-between scroll-mt-6"
    >

    
      <div className="md:w-1/2">

        <h2 className="text-4xl font-bold">Contact</h2>

        <p className="mt-4 text-gray-300 max-w-md">
          Have a project in mind? Feel free to reach out.
        </p>

        
        <div className="flex items-center gap-6 mt-6">

          
          <a
            href="https://github.com/nithahema-15"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer "
          >
           <FaGithub size={24} /> 
          </a>
            
            
          <a
            href="https://vercel.com/nithahema-15s-projects"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer "
          >
            <SiVercel size={24} />
            
          </a>
          
          <a
            href="/Nitha Resume .pdf"
            download
            className="curser-pointer"
          >
            <Download />
          </a>

        </div>

      </div>

      <div className="md:w-1/2 w-full flex flex-col gap-4"> <input type="text" placeholder="Your Name" className="p-3 rounded bg-white/10 border border-gray-600 focus:border-purple-500 outline-none" /> <input type="email" placeholder="Your Email" className="p-3 rounded bg-white/10 border border-gray-600 focus:border-purple-500 outline-none" /> <textarea rows="4" placeholder="Your Message" className="p-3 rounded bg-white/10 border border-gray-600 focus:border-purple-500 outline-none" /> <button className="bg-purple-500 py-3 rounded font-semibold hover:bg-purple-600 transition"> Send Message </button> </div> </section>
  );
}