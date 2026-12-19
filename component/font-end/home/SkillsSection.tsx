
import Image from "next/image";
import Link from "next/link";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

const SkillsSection = () => {
    return (
        <section
            id="skills"
            className="bg-[url('/innovative-bg.png')] bg-no-repeat bg-cover bg-center py-[100px]"
        >
            <div className="container-main flex flex-col items-center">

                {/* Section Heading */}
                <h4 className="text-[20px] font-[700] text-primary font-space flex gap-1 uppercase">
                    <Image
                        className="w-[20px] h-auto"
                        src="/banner-text-with.svg"
                        alt="decoration"
                        width={20}
                        height={20}
                    />
                    <span>My Technical Skills</span>
                </h4>

                <h2 className="text-[32px] sm:text-[48px] font-space font-[700] text-white max-w-[565px] mb-[15px] uppercase text-center">
                    Technologies I Use to Build Modern Websites
                </h2>
            </div>

            {/* Skills Cards */}
            <div className="flex flex-col gap-y-[50px] my-[45px] px-[10px] xl:px-0">

                {/* Frontend Fundamentals */}
                <div className="container-main flex flex-col sm:flex-row justify-between sm:items-center gap-y-[30px] sm:gap-y-0 text-white bg-white/5 backdrop-blur-12xl rounded-[15px] p-[45px] relative group">

                    <div>
                        <h2 className="font-space text-[32px] md:text-[44px] font-[700] uppercase hover:text-primary duration-300">
                            <Link href="#">Frontend Fundamentals</Link>
                        </h2>

                        <ul className="flex flex-wrap gap-[10px] mt-2 font-figtree">
                            <li className="px-[10px] py-[5px] bg-white/10 backdrop-blur-6xl rounded-[5px] text-[13px] sm:text-[16px]">
                                <Link href="#">#HTML5</Link>
                            </li>

                            <li className="px-[10px] py-[5px] bg-white/10 backdrop-blur-6xl rounded-[5px] text-[13px] sm:text-[16px]">
                                <Link href="#">#CSS3</Link>
                            </li>
                        </ul>

                        <ul className="flex flex-wrap gap-[10px] mt-2.5 font-figtree">
                            <li className="px-[10px] py-[5px] bg-white/10 backdrop-blur-6xl rounded-[5px] text-[13px] sm:text-[16px]">
                                <Link href="#">#JavaScript</Link>
                            </li>

                            <li className="px-[10px] py-[5px] bg-white/10 backdrop-blur-6xl rounded-[5px] text-[13px] sm:text-[16px]">
                                <Link href="#">#TypeScript</Link>
                            </li>
                        </ul>
                    </div>

                    <span className="absolute left-[55%] scale-[0.6] group-hover:scale-[1] opacity-0 group-hover:opacity-100 duration-600 hidden md:block">
                        <Image
                            src="/innovative-hover4.png"
                            alt="Frontend development"
                            width={250}
                            height={250}
                            style={{ height: "auto" }}
                        />
                    </span>

                    <div>
                        <Link
                            href="#"
                            aria-label="Frontend fundamentals"
                            className="inline-block px-[25px] text-[25px] py-[22px] bg-white/10 backdrop-blur-6xl rounded-[50%] group-hover:bg-primary group-hover:text-black duration-300"
                        >
                            <FaArrowUpRightFromSquare />
                        </Link>
                    </div>
                </div>

                {/* React & Next.js */}
                <div className="container-main flex flex-col sm:flex-row justify-between sm:items-center gap-y-[30px] sm:gap-y-0 text-white bg-white/5 backdrop-blur-12xl rounded-[15px] p-[45px] relative group">

                    <div>
                        <h2 className="font-space text-[32px] md:text-[44px] font-[700] uppercase hover:text-primary duration-300">
                            <Link href="#">React & Next.js</Link>
                        </h2>

                        <ul className="flex flex-wrap gap-[10px] mt-2 font-figtree">
                            <li className="px-[10px] py-[5px] bg-white/10 backdrop-blur-6xl rounded-[5px] text-[13px] sm:text-[16px]">
                                <Link href="#">#ReactJS</Link>
                            </li>

                            <li className="px-[10px] py-[5px] bg-white/10 backdrop-blur-6xl rounded-[5px] text-[13px] sm:text-[16px]">
                                <Link href="#">#NextJS</Link>
                            </li>
                        </ul>

                        <ul className="flex flex-wrap gap-[10px] mt-2.5 font-figtree">
                            <li className="px-[10px] py-[5px] bg-white/10 backdrop-blur-6xl rounded-[5px] text-[13px] sm:text-[16px]">
                                <Link href="#">#TailwindCSS</Link>
                            </li>

                            <li className="px-[10px] py-[5px] bg-white/10 backdrop-blur-6xl rounded-[5px] text-[13px] sm:text-[16px]">
                                <Link href="#">#ResponsiveDesign</Link>
                            </li>
                        </ul>
                    </div>

                    <span className="absolute left-[55%] scale-[0.6] group-hover:scale-[1] opacity-0 group-hover:opacity-100 duration-600 hidden md:block">
                        <Image
                            src="/innovative-hover3.png"
                            alt="React and Next.js development"
                            width={250}
                            height={250}
                            style={{ height: "auto" }}
                        />
                    </span>

                    <div>
                        <Link
                            href="#"
                            aria-label="React and Next.js"
                            className="inline-block px-[25px] text-[25px] py-[22px] bg-white/10 backdrop-blur-6xl rounded-[50%] group-hover:bg-primary group-hover:text-black duration-300"
                        >
                            <FaArrowUpRightFromSquare />
                        </Link>
                    </div>
                </div>

                {/* State Management */}
                <div className="container-main flex flex-col sm:flex-row justify-between sm:items-center gap-y-[30px] sm:gap-y-0 text-white bg-white/5 backdrop-blur-12xl rounded-[15px] p-[45px] relative group">

                    <div>
                        <h2 className="font-space text-[32px] md:text-[44px] font-[700] uppercase hover:text-primary duration-300">
                            <Link href="#">State Management</Link>
                        </h2>

                        <ul className="flex flex-wrap gap-[10px] mt-2 font-figtree">
                            <li className="px-[10px] py-[5px] bg-white/10 backdrop-blur-6xl rounded-[5px] text-[13px] sm:text-[16px]">
                                <Link href="#">#ReduxToolkit</Link>
                            </li>

                            <li className="px-[10px] py-[5px] bg-white/10 backdrop-blur-6xl rounded-[5px] text-[13px] sm:text-[16px]">
                                <Link href="#">#Zustand</Link>
                            </li>
                        </ul>

                        <ul className="flex flex-wrap gap-[10px] mt-2.5 font-figtree">
                            <li className="px-[10px] py-[5px] bg-white/10 backdrop-blur-6xl rounded-[5px] text-[13px] sm:text-[16px]">
                                <Link href="#">#ReactContext</Link>
                            </li>

                            <li className="px-[10px] py-[5px] bg-white/10 backdrop-blur-6xl rounded-[5px] text-[13px] sm:text-[16px]">
                                <Link href="#">#ReactHooks</Link>
                            </li>
                        </ul>
                    </div>

                    <span className="absolute left-[55%] scale-[0.6] group-hover:scale-[1] opacity-0 group-hover:opacity-100 duration-600 hidden md:block">
                        <Image
                            src="/innovative-hover2.png"
                            alt="State management"
                            width={250}
                            height={250}
                            style={{ height: "auto" }}
                        />
                    </span>

                    <div>
                        <Link
                            href="#"
                            aria-label="State management"
                            className="inline-block px-[25px] text-[25px] py-[22px] bg-white/10 backdrop-blur-6xl rounded-[50%] group-hover:bg-primary group-hover:text-black duration-300"
                        >
                            <FaArrowUpRightFromSquare />
                        </Link>
                    </div>
                </div>

                {/* Backend & API Integration */}
                <div className="container-main flex flex-col sm:flex-row justify-between sm:items-center gap-y-[30px] sm:gap-y-0 text-white bg-white/5 backdrop-blur-12xl rounded-[15px] p-[45px] relative group">

                    <div>
                        <h2 className="font-space text-[32px] md:text-[44px] font-[700] uppercase hover:text-primary duration-300">
                            <Link href="#">Backend & API Integration</Link>
                        </h2>

                        <ul className="flex flex-wrap gap-[10px] mt-2 font-figtree">
                            <li className="px-[10px] py-[5px] bg-white/10 backdrop-blur-6xl rounded-[5px] text-[13px] sm:text-[16px]">
                                <Link href="#">#Supabase</Link>
                            </li>

                            <li className="px-[10px] py-[5px] bg-white/10 backdrop-blur-6xl rounded-[5px] text-[13px] sm:text-[16px]">
                                <Link href="#">#RESTAPI</Link>
                            </li>
                        </ul>

                        <ul className="flex flex-wrap gap-[10px] mt-2.5 font-figtree">
                            <li className="px-[10px] py-[5px] bg-white/10 backdrop-blur-6xl rounded-[5px] text-[13px] sm:text-[16px]">
                                <Link href="#">#Axios</Link>
                            </li>

                            <li className="px-[10px] py-[5px] bg-white/10 backdrop-blur-6xl rounded-[5px] text-[13px] sm:text-[16px]">
                                <Link href="#">#Cloudinary</Link>
                            </li>
                        </ul>
                    </div>

                    <span className="absolute left-[55%] scale-[0.6] group-hover:scale-[1] opacity-0 group-hover:opacity-100 duration-600 hidden md:block">
                        <Image
                            src="/innovative-hover1.png"
                            alt="Backend and API integration"
                            width={250}
                            height={250}
                            style={{ height: "auto" }}
                        />
                    </span>

                    <div>
                        <Link
                            href="#"
                            aria-label="Backend and API integration"
                            className="inline-block px-[25px] text-[25px] py-[22px] bg-white/10 backdrop-blur-6xl rounded-[50%] group-hover:bg-primary group-hover:text-black duration-300"
                        >
                            <FaArrowUpRightFromSquare />
                        </Link>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default SkillsSection;
