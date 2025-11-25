import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiMenu, FiX } from "react-icons/fi";
import React, { useEffect } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false); // for navbar in mobile
  const [activeSection, setActiveSection] = React.useState("");
  const [isScroll, setIsScroll] = React.useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScroll(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  //Smooth scroll to sections
  const handleMenuClick = (sectionId) => {
    setActiveSection(sectionId);
    setIsOpen(false);

    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start", // aligns to the top
      });
    }
  };

  const menuItems = [
    {
      id: "about",
      label: "About",
    },
    {
      id: "skills",
      label: "Skills",
    },
    {
      id: "experience",
      label: "Experience",
    },
    {
      id: "work",
      label: "Projects",
    },
    {
      id: "education",
      label: "Education",
    },
    {
      id: "contact",
      label: "Contact",
    },
  ];

  return (
    <>
      <div
        className={`fixed top-0 w-full z-50 transition duration-300 px-[7vw] md:px-[7vw] lg:px-[20vw] ${
          isScroll
            ? "bg-[#050414] bg-opacity-50 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }`} // Change navabr bg when scolled
      >
        <div className="text-white py-5 flex justify-between items-center ">
          <div className="text-lg font-semibold cursor-pointer">
            {" "}
            {/*Logo*/}
            <span className="text-[#8245ec]">&lt;</span>
            <span className="text-white">Ramesh</span>
            <span className="text-[#8245ec]">&gt;</span>
          </div>
          {/*Desktop Menu*/}
          <ul className="hidden md:flex space-x-8 text-gray-300">
            {menuItems.map((item) => (
              <li
                key={item.id}
                className={`cursor-pointer hover:text-[#8245ec] ${
                  activeSection === item.id ? "text-[#8245ec]" : ""
                }`}
              >
                <button onClick={() => handleMenuClick(item.id)}>
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          {/*Social Media Icons*/}
          <div className="hidden md:flex space-x-4">
            <a
              href="https://www.linkedin.com/in/ramesh-choudhary-7471bb267/"
              target="blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover: text-[#8245ec]"
            >
              <FaLinkedin size={20} />
            </a>
            <a
              href="https://github.com/ramesh-choudhary-1209"
              target="blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover: text-[#8245ec]"
            >
              <FaGithub size={20} />
            </a>
          </div>

          {/*Mobile Menu Icons*/}
          <div className="md:hidden flex items-center">
            {isOpen ? (
              <FiX
                className="text-3xl text-[#8245ec] cursor-pointer"
                onClick={() => setIsOpen(false)}
              />
            ) : (
              <FiMenu
                className="text-3xl text-[#8245ec] cursor-pointer"
                onClick={() => setIsOpen(true)}
              />
            )}
          </div>

          {/*Mobile Menu Items*/}
          {isOpen && (
            <div className="absolute top-16 left-1/2 transform -translate-x-1/2 w-4/5 bg-[#050414] bg-opacity-50 backdrop-blur-md rounded-lg shadow-lg">
              <ul className="flex flex-col items-center py-4 space-y-4 text-gray-300">
                {menuItems.map((item) => (
                  <li
                    key={item.id}
                    className={`cursor-pointer hover:text-white ${
                      activeSection === item.id ? "text-[#8245ec]" : ""
                    }`}
                  >
                    <button onClick={() => handleMenuClick(item.id)}>
                      {item.label}
                    </button>
                  </li>
                ))}
                <div className="flex space-x-4">
                  <a
                    href="https://www.linkedin.com/in/ramesh-choudhary-7471bb267/"
                    target="blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover: text-white"
                  >
                    <FaLinkedin size={20} />
                  </a>
                  <a
                    href="https://github.com/ramesh-choudhary-1209"
                    target="blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover: text-white"
                  >
                    <FaGithub size={20} />
                  </a>
                </div>
              </ul>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
export default Navbar;
