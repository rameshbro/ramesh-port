import React from "react";
import AboutImage from "../assets/port-img-3.png";
import { ImHtmlFive2 } from "react-icons/im";
import { DiCss3Full } from "react-icons/di";
import { SiTailwindcss } from "react-icons/si";
import { AiOutlineJavaScript } from "react-icons/ai";
import { SiSemanticuireact } from "react-icons/si";

import { TbBrandMongodb } from "react-icons/tb";
// import { SiExpress } from "react-icons/si";
import node from '../assets/img-node.avif'

const About = () => {
  return (
    <div className="bg-black text-white py-20" id="about">
      <div className="container mx-auto px-8 md:px-16 lg:px-24">
        <h2 className="text-4xl font-bold text-center mb-12">About Me</h2>
        <div className="flex flex-col md:flex-row items-center md:space-x-12">
          <img
            src={AboutImage}
            alt=""
            className="w-64 h-96 rounded object-cover mb-8 md:mb-0"
          />
          <div className="flex-1">
            <p className="text-lg mb-8">
            I recently completed a Full Stack Web Development course at Edureka Learning Center, where I mastered HTML, CSS, JavaScript, React, and MongoDB. My training included developing a dynamic e-commerce site, showcasing my skills in creating responsive user interfaces. I’m excited to apply my expertise to innovative web development projects and solve real-world problems.
            </p>
            <div className="space-y-4">

              <div className="border-2 border-blue-300 p-10 rounded-xl">
                <div className="flex gap-5 flex-wrap">
                <li className="flex items-center border-2 rounded-xl p-2 gap-2 border-blue-300"><ImHtmlFive2 className=" text-2xl text-amber-500"/>HTML</li>
                <li className="flex items-center border-2 rounded-xl p-2 gap-2 border-blue-300"><DiCss3Full className="  bg-blue-500 rounded-sm text-2xl text-white"/>CSS</li>
                <li className="flex items-center border-2 rounded-xl p-2 gap-2 border-blue-300"><SiTailwindcss className="  bg-white text-2xl rounded-sm text-blue-500"/>TAILWINDCSS</li>
                <li className="flex items-center border-2 rounded-xl p-2 gap-2 border-blue-300"><AiOutlineJavaScript className="  text-black text-2xl rounded-sm bg-yellow-300"/>JAVASCRIPT</li>
                <li className="flex items-center border-2 rounded-xl p-2 gap-2 border-blue-300"><SiSemanticuireact className=" text-sky-400 text-2xl"/>REACT JS</li>
                
                <li className="flex items-center border-2 rounded-xl p-2 gap-2 border-blue-300"><img src={node} className="h-6 w-8 rounded-sm" alt="" />NODE JS + EXPRESS JS</li>
                <li className="flex items-center border-2 rounded-xl p-2 gap-2 border-blue-300"><TbBrandMongodb className="  text-green-500"/>MONGO DB</li>
                
                </div>
              </div>
              {/* <div className="flex items-center">
                <label htmlFor="htmlandcss" className="w-2/12">
                  HTML & CSS
                </label>
                <div className="grow bg-gray-800 rounded-full h-2.5">
                  <div
                    className="bg-gradient-to-r from-green-400 to-blue-500 h-2.5 rounded-full 
                    transform transition-transform duration-300 hover:scale-105 w-10/12"
                  ></div>
                </div>
              </div>
              <div className="flex items-center">
                <label htmlFor="htmlandcss" className="w-2/12">
                  React JS
                </label>
                <div className="grow bg-gray-800 rounded-full h-2.5">
                  <div
                    className="bg-gradient-to-r from-green-400 to-blue-500 h-2.5 rounded-full 
                    transform transition-transform duration-300 hover:scale-105 w-11/12"
                  ></div>
                </div>
              </div>
              <div className="flex items-center">
                <label htmlFor="htmlandcss" className="w-2/12">
                  Node JS
                </label>
                <div className="grow bg-gray-800 rounded-full h-2.5">
                  <div
                    className="bg-gradient-to-r from-green-400 to-blue-500 h-2.5 rounded-full 
                    transform transition-transform duration-300 hover:scale-105 w-9/12"
                  ></div>
                </div>
              </div> */}
            </div>
            <div className="mt-12 flex justify-between text-center">
             
                {/* <div>
                    <h3 className="text-2xl font-bold text-transparent bg-clip-text 
                bg-gradient-to-r from-green-400 to-blue-500">
                        3+
                    </h3>
                    <p>Years Experience</p>
                </div>
                <div>
                    <h3 className="text-2xl font-bold text-transparent bg-clip-text 
                bg-gradient-to-r from-green-400 to-blue-500">
                        50+
                    </h3>
                    <p>Projects Completed</p>
                </div>
                <div>
                    <h3 className="text-2xl font-bold text-transparent bg-clip-text 
                bg-gradient-to-r from-green-400 to-blue-500">
                        10+
                    </h3>
                    <p>Happy Clients</p>
                </div> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
