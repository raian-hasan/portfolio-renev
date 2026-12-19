/* eslint-disable react/no-unescaped-entities */

import Image from "next/image";
import Link from "next/link";
import { FaCode } from "react-icons/fa6";

const AboutMe = () => {
    return (
        <section id="about" className="py-[80px] md:py-[110px] xl:py-[150px]">
            <div className="container-main flex flex-col xl:flex-row items-center gap-[40px] lg:gap-[60px] xl:gap-[80px]">

                {/* About Image */}
                <div className="w-full xl:w-1/2 flex justify-center">
                    <div className="relative w-full max-w-[500px]">
                        <div className="absolute -top-4 -left-4 w-full h-full border border-primary rounded-[15px]"></div>

                        <Image
                            className="relative z-10 w-full h-auto rounded-[15px] object-cover"
                            src="/hero-img.jpeg"
                            alt="Raian Hasan - Frontend Developer"
                            width={500}
                            height={550}
                        />
                    </div>
                </div>

                {/* About Content */}
                <div className="w-full xl:w-1/2 py-5 lg:py-[30px]">

                    {/* Section Subtitle */}
                    <h4 className="text-[16px] md:text-[20px] lg:text-[24px] font-[700] text-primary font-space flex items-center gap-2 uppercase mb-4">
                        <Image
                            className="w-[18px] lg:w-[25px] h-auto"
                            src="/banner-text-with.svg"
                            alt="decoration"
                            width={25}
                            height={25}
                        />
                        About Me
                    </h4>

                    {/* Heading */}
                    <h2 className="text-[32px] sm:text-[38px] md:text-[48px] xl:text-[52px] font-space font-[700] text-white max-w-[600px] mb-[20px] uppercase leading-[1.15]">
                        Building Modern Websites With{" "}
                        <span className="text-primary">Purpose & Passion</span>
                    </h2>

                    {/* Description */}
                    <p className="text-[16px] md:text-[18px] font-figtree font-[500] text-[#fffc] max-w-[580px] leading-[1.8]">
                        Hi, I'm Raian Hasan, a Full Stack Web Developer passionate about building modern, responsive, and user-friendly web applications.

                        I enjoy turning creative ideas into functional digital experiences using React, Next.js, TypeScript, and Tailwind CSS. I focus on writing clean code, creating smooth user interfaces, and continuously improving my development skills through real-world projects.
                    </p>

                    {/* Technology Stack */}
                    <div className="p-5 md:p-6 bg-[#121518] rounded-[10px] mt-[25px] mb-[30px]">

                        <div className="flex items-center gap-3 mb-5">
                            <span className="text-primary text-[22px]">
                                <FaCode />
                            </span>

                            <h3 className="text-[20px] md:text-[22px] font-space font-[700] text-white">
                                Technologies I Work With
                            </h3>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            {[
                                "HTML",
                                "CSS",
                                "JavaScript",
                                "TypeScript",
                                "React",
                                "Next.js",
                                "Tailwind CSS",
                                "Redux Toolkit",
                                "Zustand",
                                "Supabase",
                            ].map((skill) => (
                                <span
                                    key={skill}
                                    className="px-4 py-2 text-[14px] md:text-[15px] font-figtree font-[600] text-white bg-[#202328] border border-[#33363B] rounded-full hover:border-primary hover:text-primary duration-300"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>



                </div>
            </div>
        </section>
    );
};

export default AboutMe;
