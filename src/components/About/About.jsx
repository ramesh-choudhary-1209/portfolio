import React from "react";
import { Typewriter } from "react-simple-typewriter";
import Tilt from "react-parallax-tilt";
import ProfileImage from "../../assets/profile2.jpg";

const About = () => {
  return (
    <section
      id="about"
      className="py-4 px-[7vw] md:px-[7vw] lg:px-[20vw] font-sans mt-16 md:mt-24 lg:mt-32"
    >
      <div className="flex flex-col-reverse md:flex-row justify-between items-center">
        {/* Left Side */}
        <div className="md:w-1/2 md:text-left mt-8 md:mt-0">
          {/* Greeting */}
          <h1 className="text-3xl md:text-4xl font-bold font-bold text-white mb-2 leading-tight">
            Hi, I am
          </h1>
          {/* Name */}
          <h2 className="text-4xl md:text-6xl sm:text-5xl font-bold text-white mb-2 leading-tight">
            Ramesh
          </h2>
          {/* Skills heading with typing effect */}
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#8245ec] mb-3 leading-tight">
            <span className="text-white">I am a </span>
            <Typewriter
              words={["Web Developer", "Software Engineer", "Data Scientist"]}
              loop={true}
              cursor
              cursorStyle="|"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1000}
            />
          </h3>
          {/* About me Paragraph */}
          <p className="text-base sm:text-lg md:text-lg text-gray-400 mb-10 mt-10 leading-relaxed">
            I'm a 7th-semester Computer Science Engineering student at BMSIT
            with expertise in Python, Java, and C++. I build machine learning
            models, efficient algorithms, and full-stack applications, with
            strong skills in DSA and a passion for collaboration.
          </p>

          {/* Resume Buttom */}
          <a
            href="https://drive.google.com/file/d/1OV6ygK8uBm-3T4jXQ098qIMtaAi3lYfl/view?usp=sharing"
            target="_new"
            rel="noopener noreferrer"
            className="inline-block text-white py-3 px-8 rounded-full mt-5 text-lg font-bold transition duration-300 transform hover:scale-105"
            style={{
              background: "linear-gradient(90deg, #8245ec, #a855f7)",
              boxShadow: "0 0 2px #8245ec, 0 0 2px #8245ec, 0 0 40px #8245ec",
            }}
          >
            DOWNLOAD RESUME
          </a>
        </div>

        {/* Right Side */}
        <div className="md:w-1/2 flex justify-center md:justify-end ">
          <Tilt className="w-48 h-48 sm:w-64 sm:h-64 md:w-[30rem] md:h-[30rem] border-4 border-purple-700 rounded-full">
            <img
              src={ProfileImage}
              alt="Ramesh"
              className="w-full h-full rounded-full object-cover drop-shadow-[0_10px_20px_rgba(130,69,236,0.5)]"
            />
          </Tilt>
        </div>
      </div>
    </section>
  );
};
export default About;
