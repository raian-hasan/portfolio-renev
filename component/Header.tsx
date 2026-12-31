
/* eslint-disable react/no-unescaped-entities */

"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
    FaMagnifyingGlass,
    FaBarsStaggered,
    FaXmark,
} from "react-icons/fa6";

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    const navLinks = [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "Skills", href: "#skills" },
        { name: "Projects", href: "#projects" },
        { name: "Contact", href: "#contact" },
    ];

    // Detect page scroll
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <>
            <header
                className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ease-in-out ${isScrolled
                        ? "px-0 pt-0"
                        : "px-[10px] pt-[20px]"
                    }`}
            >
                <div
                    className={`container-main mx-auto flex justify-between items-center font-space text-white bg-white/10 backdrop-blur-2xl transition-all duration-500 ease-in-out ${isScrolled
                            ? "w-full max-w-none rounded-none px-5 sm:px-8 lg:px-12 py-[10px]"
                            : "rounded-[15px] py-[15px] lg:py-[20px]"
                        }`}
                >
                    {/* Logo */}
                    <div className="shrink-0">
                        <Link href="#home">
                            <Image
                                className={`h-auto transition-all duration-500 ${isScrolled
                                        ? "w-[100px] sm:w-[110px]"
                                        : "w-[122px]"
                                    }`}
                                src="/logo-one.png"
                                alt="logo"
                                width={122}
                                height={50}
                                priority
                            />
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:block">
                        <ul
                            className={`flex items-center text-[18px] transition-all duration-500 ${isScrolled
                                    ? "gap-[20px] xl:gap-[35px]"
                                    : "gap-[35px] xl:gap-[50px]"
                                }`}
                        >
                            {navLinks.map((link) => (
                                <li
                                    key={link.name}
                                    className="hover:text-primary duration-300 whitespace-nowrap"
                                >
                                    <Link href={link.href}>
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Header Actions */}
                    <div
                        className={`flex shrink-0 items-center transition-all duration-500 ${isScrolled ? "gap-2 sm:gap-3" : "gap-5"
                            }`}
                    >
                        {/* Search */}
                        <div
                            className={`border-r border-[#3E423B] transition-all duration-500 ${isScrolled
                                    ? "px-[10px]"
                                    : "px-[15px]"
                                }`}
                        >
                            <Link
                                className="hover:text-primary duration-300"
                                href="#projects"
                                aria-label="Explore projects"
                            >
                                <FaMagnifyingGlass
                                    className={`transition-all duration-500 ${isScrolled
                                            ? "text-[17px]"
                                            : "text-[20px]"
                                        }`}
                                />
                            </Link>
                        </div>

                        {/* Let's Talk */}
                        <div className="transition-transform hover:-translate-y-[3px] duration-300 group hidden sm:block">
                            <Link
                                className={`inline-block bg-primary text-black rounded-[10px] border-b-[4px] border-[#9FBD17] font-[700] uppercase group-hover:bg-white group-hover:text-black group-hover:border-white duration-300 whitespace-nowrap ${isScrolled
                                        ? "px-[14px] py-[9px] text-[14px]"
                                        : "px-[20px] py-[15px] text-[18px]"
                                    }`}
                                href="#contact"
                            >
                                <span>Let's Build Together</span>
                            </Link>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            type="button"
                            onClick={() => setMenuOpen(true)}
                            className="lg:hidden text-[25px] hover:text-primary duration-300"
                            aria-label="Open navigation menu"
                            aria-expanded={menuOpen}
                        >
                            <FaBarsStaggered />
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile Overlay */}
            <div
                onClick={closeMenu}
                className={`fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${menuOpen
                        ? "opacity-100 visible"
                        : "opacity-0 invisible pointer-events-none"
                    }`}
            />

            {/* Mobile Slide Navigation */}
            <aside
                inert={!menuOpen}
                aria-hidden={!menuOpen}
                className={`fixed top-0 right-0 z-[70] h-screen w-[85%] max-w-[380px] bg-[#111111] border-l border-white/10 transition-transform duration-500 ease-in-out lg:hidden ${menuOpen
                        ? "translate-x-0"
                        : "translate-x-full"
                    }`}
            >
                {/* Drawer Header */}
                <div className="flex justify-between items-center px-[25px] py-[25px] border-b border-white/10">
                    <Link href="#home" onClick={closeMenu}>
                        <Image
                            src="/logo-one.png"
                            alt="logo"
                            width={122}
                            height={50}
                            className="w-[110px] h-auto"
                        />
                    </Link>

                    <button
                        type="button"
                        onClick={closeMenu}
                        className="text-white text-[25px] hover:text-primary duration-300"
                        aria-label="Close navigation menu"
                    >
                        <FaXmark />
                    </button>
                </div>

                {/* Mobile Links */}
                <nav className="px-[25px] py-[35px] font-space">
                    <p className="text-primary text-[13px] font-bold uppercase tracking-[3px] mb-[25px]">
                        Navigation
                    </p>

                    <ul className="flex flex-col">
                        {navLinks.map((link, index) => (
                            <li
                                key={link.name}
                                className="border-b border-white/10"
                            >
                                <Link
                                    href={link.href}
                                    onClick={closeMenu}
                                    className="flex items-center justify-between py-[18px] text-white text-[20px] font-semibold hover:text-primary duration-300"
                                >
                                    <span>{link.name}</span>

                                    <span className="text-primary text-[14px]">
                                        0{index + 1}
                                    </span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Drawer Footer */}
                <div className="absolute bottom-0 left-0 w-full p-[25px]">
                    <Link
                        href="#contact"
                        onClick={closeMenu}
                        className="block text-center bg-primary text-black font-bold uppercase text-[16px] py-[17px] rounded-[10px] hover:bg-white duration-300"
                    >
                        Let's Build Together
                    </Link>
                </div>
            </aside>
        </>
    );
};

export default Header;
