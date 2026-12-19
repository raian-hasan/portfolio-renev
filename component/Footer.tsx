
import Image from "next/image";
import Link from "next/link";
import {
    FaFacebookF,
    FaLinkedinIn,
    FaPhoneVolume,
    FaLocationDot,
    FaGithub,
    FaFacebook,
} from "react-icons/fa6";
import { MdOutlineEmail } from "react-icons/md";

const Footer = () => {
    return (
        <footer className="bg-[url('/footer-bg.png')] bg-no-repeat bg-right bg-bottom">
            <div className="container-main grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-y-8 lg:gap-0 justify-between text-white py-[60px]">

                {/* Footer Logo & Social Links */}
                <div>
                    <Link href="/">
                        <Image
                            className="w-[122px] h-auto block mb-[20px]"
                            src="/logo-two.png"
                            alt="logo 2"
                            width={122}
                            height={50}
                        />
                    </Link>

                    <p className="max-w-[270px] font-figtree font-[500] text-[18px]">
                        At Renev, we believe that every business has the potential to the thrive with the right guidance.
                    </p>

                    <ul className="flex gap-2.5 mt-5">
                        <li>
                            <Link className="inline-flex px-[8px] py-[7px] hover:bg-primary hover:text-black duration-300 bg-[#1D1F23] rounded-full" href="https://www.facebook.com/profile.php?id=61591362084688">
                                <FaFacebookF />
                            </Link>
                        </li>

                        <li>
                            <Link className="inline-flex px-[8px] py-[7px] hover:bg-primary hover:text-black duration-300 bg-[#1D1F23] rounded-full" href="https://www.linkedin.com/in/raian-hasan/">
                                <FaLinkedinIn />
                            </Link>
                        </li>

                        <li>
                            <Link
                                className="inline-flex px-[8px] py-[7px] hover:bg-primary hover:text-black duration-300 bg-[#1D1F23] rounded-full"
                                href="https://github.com/raian-hasan"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <FaGithub />
                            </Link>
                        </li>

                        <li>
                            <Link
                                className="inline-flex px-[8px] py-[7px] hover:bg-primary hover:text-black duration-300 bg-[#1D1F23] rounded-full"
                                href="https://www.facebook.com/profile.php?id=61587165287377"
                            >
                                <FaFacebook />
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-[24px] font-space font-[700] mb-[20px]">
                        Quick Links
                    </h3>

                    <ul className="inline-block">
                        <li className="font-figtree font-[500] hover:text-primary duration-300 mb-4">
                            <Link href="#home">Home</Link>
                        </li>

                        <li className="font-figtree font-[500] hover:text-primary duration-300 mb-4">
                            <Link href="#about">About</Link>
                        </li>

                        <li className="font-figtree font-[500] hover:text-primary duration-300 mb-4">
                            <Link href="#skills">Skills</Link>
                        </li>

                        {/* <li className="font-figtree font-[500] hover:text-primary duration-300 mb-4">
                            <Link href="#services">Services</Link>
                        </li> */}

                        <li className="font-figtree font-[500] hover:text-primary duration-300 mb-4">
                            <Link href="#projects">Projects</Link>
                        </li>

                        <li className="font-figtree font-[500] hover:text-primary duration-300 mb-4">
                            <Link href="#contact">Contact</Link>
                        </li>
                    </ul>
                </div>

                {/* Contact Me */}
                <div>
                    <h3 className="text-[24px] font-space font-[700] mb-[20px]">
                        Contact Me
                    </h3>

                    <ul className="inline-block">
                        <li className="font-figtree font-[500] hover:text-primary duration-300 mb-4">
                            <Link className="flex gap-2 items-center" href="tel:+11234567890">
                                <span><FaPhoneVolume /></span>
                                <span>01703074811</span>
                            </Link>
                        </li>

                        <li className="font-figtree font-[500] hover:text-primary duration-300 mb-4">
                            <Link className="flex gap-2 items-center" href="#contact">
                                <span><FaLocationDot /></span>
                                <span>Dogair Bazar, Signboard, Narayanganj</span>
                            </Link>
                        </li>

                        <li className="font-figtree font-[500] hover:text-primary duration-300 mb-4">
                            <Link className="flex gap-2 items-center" href="mailto:renevagency@com">
                                <span><MdOutlineEmail /></span>
                                <span>raianhasan34@gmail.com</span>
                            </Link>
                        </li>

                        {/* <li className="font-figtree font-[500] hover:text-primary duration-300 mb-4">
                            <Link className="flex gap-2 items-center" href="https://renevagency.com">
                                <span><FaGlobe /></span>
                                <span>renevagency.com</span>
                            </Link>
                        </li> */}
                    </ul>
                </div>

                {/* Newsletter */}
                <div>
                    <h3 className="text-[24px] font-space font-[700]">
                        Join Newsletter
                    </h3>

                    <ul className="flex mt-7">
                        <li className="-m-3">
                            <Image className="w-[45px] h-[45px] object-cover border-2 border-white rounded-full" src="/footer-girl.png" alt="Subscriber" width={45} height={45} />
                        </li>

                        <li className="-m-3">
                            <Image className="w-[45px] h-[45px] object-cover border-2 border-white rounded-full" src="/footer-girl.png" alt="Subscriber" width={45} height={45} />
                        </li>

                        <li className="-m-3">
                            <Image className="w-[45px] h-[45px] object-cover border-2 border-white rounded-full" src="/footer-girl.png" alt="Subscriber" width={45} height={45} />
                        </li>

                        <li className="-m-3">
                            <Image className="w-[45px] h-[45px] object-cover border-2 border-white rounded-full" src="/footer-girl.png" alt="Subscriber" width={45} height={45} />
                        </li>

                        <li className="-m-3">
                            <Image className="w-[45px] h-[45px] object-cover border-2 border-white rounded-full" src="/footer-girl.png" alt="Subscriber" width={45} height={45} />
                        </li>

                        <li className="-m-3">
                            <Image className="w-[45px] h-[45px] object-cover border-2 border-white rounded-full" src="/footer-girl.png" alt="Subscriber" width={45} height={45} />
                        </li>

                        <li className="-m-3">
                            <Image className="w-[45px] h-[45px] object-cover border-2 border-white rounded-full" src="/footer-girl.png" alt="Subscriber" width={45} height={45} />
                        </li>

                        <li className="-m-3">
                            <span className="inline-flex w-12 h-12 items-center justify-center rounded-full bg-primary text-black font-space">
                                2K+
                            </span>
                        </li>
                    </ul>

                    <form action="#" method="get" className="mt-10 relative w-full md:w-[320px]">
                        <input
                            className="w-full h-[65px] rounded-[10px] border border-[#1D1F23] font-space text-[16px] font-[600] pl-5 pr-[145px] bg-[#1D1F23] outline-none focus:border-primary duration-300"
                            type="email"
                            name="email"
                            placeholder="Email"
                        />

                        <button
                            type="submit"
                            className="absolute right-[5px] top-[5px] bottom-[5px] px-[15px] bg-primary text-black rounded-[8px] border-b-[4px] border-[#9FBD17] text-[15px] font-[700] uppercase hover:bg-white hover:border-white duration-300"
                        >
                            Subscribe
                        </button>
                    </form>
                </div>
            </div>

            {/* Copyright */}
            <div className="container-main flex justify-center py-[20px] border-t-[1px] border-[#222328]">
                <span className="font-figtree text-[18px] inline-block text-white font-[500]">
                    © Copyright 2026 - Renev. Designed by Raian Hasan
                </span>
            </div>
        </footer>
    );
};

export default Footer;
