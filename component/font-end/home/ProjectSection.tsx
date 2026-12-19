/* eslint-disable react-hooks/set-state-in-effect */

"use client";

import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { useEffect, useState } from "react";
import "swiper/css";





const projects = [
    {
        id: 1,
        image: "/portfolio1.png",
    },
    {
        id: 2,
        image: "/portfolio2.png",
    },
    {
        id: 3,
        image: "/portfolio1.png",
    },
    {
        id: 4,
        image: "/portfolio2.png",
    },
];

const ProjectSection = () => {

    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) {
        return null;
    }

    return (
        <section id="projects" className="py-[100px]">

            {/* Section Heading */}
            <div className="container-main mb-[70px] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">

                <div>
                    <h4 className="text-[20px] lg:text-[24px] font-[700] text-primary font-space flex gap-1 uppercase">
                        <Image
                            className="w-[20px] lg:w-[25px] h-auto"
                            src="/favicon.svg"
                            alt="ball"
                            width={25}
                            height={25}
                        />

                        <span>Showcasing My Impact</span>
                    </h4>

                    <h2 className="text-[32px] md:text-[48px] font-space font-[700] text-white mb-[15px] uppercase">
                        My Portfolio showcase
                    </h2>
                </div>

                <Link
                    href="/projects"
                    className="block font-space text-center border-b-4 hover:-translate-y-1 border-[#9FBD17] hover:border-white duration-300 bg-primary text-black font-bold uppercase text-[16px] py-[17px] px-8 rounded-[10px] hover:bg-white duration-300 whitespace-nowrap"
                >
                    View All Projects
                </Link>
            </div>

            {/* Project Slider */}
            <div className="container-main">

                <Swiper
                    modules={[Autoplay]}
                    slidesPerView={1}
                    spaceBetween={20}
                    loop={true}
                    speed={800}
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    breakpoints={{
                        768: {
                            slidesPerView: 2,
                            spaceBetween: 20,
                        },
                    }}
                >

                    {projects.map((project) => (
                        <SwiperSlide key={project.id}>

                            <div className="overflow-hidden rounded-[20px] relative group">

                                <Image
                                    className="w-full h-auto group-hover:scale-[1.1] duration-300 group-hover:rotate-2"
                                    src={project.image}
                                    alt="portfolio"
                                    width={633}
                                    height={450}
                                />

                                <span className="inline-block w-full h-full bg-black/20 scale-[0.6] group-hover:scale-[1] duration-300 absolute left-0 top-0 opacity-0 group-hover:opacity-100 rounded-[20px]"></span>

                                <span className="w-[350px] max-w-[90%] h-[150px] bg-white absolute -bottom-48 group-hover:-translate-y-55 duration-500 rounded-[10px] left-[50%] -translate-x-[50%] flex flex-col justify-center">

                                    <p className="block text-center font-space font-[600] uppercase relative">

                                        <span className="px-[16px] py-[13px] bg-primary rounded-[50%] border-15 border-white absolute left-[50%] -top-21 -translate-x-[50%]">
                                            <FaArrowRight className="-rotate-[40deg]" />
                                        </span>

                                        <span className="text-black">
                                            Web design for
                                            business
                                        </span>

                                    </p>

                                    <p className="block text-center font-space text-black font-[700] text-[20px] uppercase hover:text-primary duration-300">

                                        <Link href="#">
                                            User interface design
                                        </Link>

                                    </p>

                                </span>

                            </div>

                        </SwiperSlide>
                    ))}

                </Swiper>

            </div>

        </section>
    );
};

export default ProjectSection;
