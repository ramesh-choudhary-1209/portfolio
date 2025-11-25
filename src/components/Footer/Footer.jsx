import { FaLinkedin, FaGithub } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

const Footer = () => {
  // Smooth Scroll
  const handleScroll = (sectionid) => {
    const section = document.getElementById(sectionid);
    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start", // aligns to the top
      });
    }
  };

  return (
    <footer className="text-white py-8 px-[12vw] md:px-[7vw] lg:px-[20vw]">
      <div className="container mx-auto text-center">
        <h2 className="text-xl font-semibold text-purple-500">Ramesh</h2>
        {/* Navigation Links */}
        <nav className="flex flex-wrap justify-center space-x-4 sm:space-x-6 mt-4">
          {[
            { name: "About", id: "about" },
            { name: "Skills", id: "skills" },
            { name: "Experience", id: "experience" },
            { name: "Projects", id: "work" },
            { name: "Education", id: "education" },
          ].map((item, index) => (
            <button
              key={index}
              onClick={() => handleScroll(item.id)}
              className="hover:text-purple-500 sm:text-base text-sm my-1"
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Social media Icons */}

        <div className="flex flex-wrap justify-center space-x-4 mt-4">
          {[
            {
              icon: <FaGithub />,
              link: "https://github.com/ramesh-choudhary-1209",
            },
            {
              icon: <FaLinkedin />,
              link: "https://www.linkedin.com/in/ramesh-choudhary-7471bb267/",
            },
            {
              icon: <SiLeetcode />,
              link: "https://leetcode.com/u/ramesh-1209/",
            },
          ].map((item, index) => (
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              key={index}
              className="hover:text-purple-500 sm:text-2xl text-xl my-1"
            >
              {item.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
export default Footer;
