
"use client";

/* eslint-disable react/no-unescaped-entities */

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
    FaEnvelope,
    FaGithub,
    FaLinkedinIn,
    FaLocationDot,
    FaPaperPlane,
} from "react-icons/fa6";

const ContactSection = () => {
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState("");

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setLoading(true);
        setStatus("");

        const form = e.currentTarget;
        const formData = new FormData(form);

        const contactData = {
            name: formData.get("name"),
            email: formData.get("email"),
            subject: formData.get("subject"),
            message: formData.get("message"),
        };

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(contactData),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Something went wrong!");
            }

            setStatus("Message sent successfully! I'll contact you soon.");
            form.reset();

        } catch (error) {
            console.error("Contact form error:", error);

            setStatus(
                error instanceof Error
                    ? error.message
                    : "Failed to send message. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <section id="contact" className="py-[100px] relative overflow-hidden">

            {/* Background Glow */}
            <div className="absolute w-[300px] h-[300px] bg-primary/10 blur-[150px] rounded-full top-[20%] left-[-150px] pointer-events-none"></div>

            <div className="container-main relative z-10">

                {/* Section Heading */}
                <div className="mb-[60px]">

                    <h4 className="text-[20px] lg:text-[24px] font-[700] text-primary font-space flex gap-2 items-center uppercase">
                        <FaEnvelope className="text-[20px]" />
                        <span>Get In Touch</span>
                    </h4>

                    <h2 className="text-[35px] md:text-[55px] lg:text-[65px] font-space font-[700] text-white uppercase leading-tight mt-3">
                        Let's Work <span className="text-primary">Together</span>
                    </h2>

                    <p className="text-white/50 font-figtree text-[15px] md:text-[17px] mt-4 max-w-[550px] leading-[1.8]">
                        Have a project in mind or looking for a frontend developer?
                        Feel free to get in touch. I'd love to hear from you.
                    </p>

                </div>

                {/* Contact Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-[70px]">

                    {/* Left Side */}
                    <div className="flex flex-col justify-between gap-10">

                        <div>

                            <h3 className="text-white text-[25px] md:text-[32px] font-space font-[700] mb-4">
                                Let's Start a Conversation
                            </h3>

                            <p className="text-white/50 font-figtree leading-[1.8] max-w-[450px]">
                                I'm always open to discussing new projects,
                                creative ideas, or opportunities to be part
                                of your vision.
                            </p>

                        </div>

                        {/* Contact Information */}
                        <div className="flex flex-col gap-5">

                            {/* Email */}
                            <div className="flex items-center gap-5 p-5 rounded-[12px] bg-white/[0.04] border border-white/10 hover:border-primary/50 duration-300 group">

                                <div className="w-[55px] h-[55px] flex items-center justify-center rounded-[10px] bg-primary/10 text-primary text-[22px] group-hover:bg-primary group-hover:text-black duration-300">
                                    <FaEnvelope />
                                </div>

                                <div>
                                    <p className="text-white/40 text-[13px] font-figtree mb-1">
                                        Email Address
                                    </p>

                                    <Link
                                        href="mailto:raianhasan34@gmail.com"
                                        className="text-white text-[15px] sm:text-[17px] font-space hover:text-primary duration-300"
                                    >
                                        raianhasan34@gmail.com
                                    </Link>
                                </div>

                            </div>

                            {/* Location */}
                            <div className="flex items-center gap-5 p-5 rounded-[12px] bg-white/[0.04] border border-white/10 hover:border-primary/50 duration-300 group">

                                <div className="w-[55px] h-[55px] flex items-center justify-center rounded-[10px] bg-primary/10 text-primary text-[22px] group-hover:bg-primary group-hover:text-black duration-300">
                                    <FaLocationDot />
                                </div>

                                <div>
                                    <p className="text-white/40 text-[13px] font-figtree mb-1">
                                        Location
                                    </p>

                                    <p className="text-white text-[16px] font-space">
                                        Dogair Bazar, Signboard, Narayanganj
                                    </p>
                                </div>

                            </div>

                        </div>

                        {/* Social Links */}
                        <div>

                            <p className="text-white/50 text-[14px] font-figtree mb-4 uppercase tracking-[2px]">
                                Follow Me
                            </p>

                            <div className="flex gap-3">

                                <Link
                                    href="https://github.com/raian-hasan"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="GitHub"
                                    className="w-[50px] h-[50px] flex items-center justify-center rounded-full border border-white/20 text-white text-[20px] hover:bg-primary hover:text-black hover:border-primary duration-300"
                                >
                                    <FaGithub />
                                </Link>

                                <Link
                                    href="https://www.linkedin.com/in/raian-hasan/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="LinkedIn"
                                    className="w-[50px] h-[50px] flex items-center justify-center rounded-full border border-white/20 text-white text-[20px] hover:bg-primary hover:text-black hover:border-primary duration-300"
                                >
                                    <FaLinkedinIn />
                                </Link>

                            </div>

                        </div>

                    </div>

                    {/* Right Side - Contact Form */}
                    <div className="bg-white/[0.04] border border-white/10 rounded-[20px] p-6 sm:p-8 md:p-10">

                        <h3 className="text-white text-[25px] md:text-[30px] font-space font-[700] mb-2">
                            Send Me a Message
                        </h3>

                        <p className="text-white/40 font-figtree text-[14px] mb-8">
                            Fill out the form below and let's talk about your project.
                        </p>

                        <form
                            onSubmit={handleSubmit}
                            className="flex flex-col gap-6"
                        >

                            {/* Name */}
                            <div>
                                <label className="block text-white/80 text-[14px] font-figtree mb-2">
                                    Your Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter your name"
                                    required
                                    className="w-full bg-black/40 border border-white/10 rounded-[8px] px-5 py-4 text-white text-[14px] font-figtree outline-none focus:border-primary duration-300 placeholder:text-white/25"
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-white/80 text-[14px] font-figtree mb-2">
                                    Your Email
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    required
                                    className="w-full bg-black/40 border border-white/10 rounded-[8px] px-5 py-4 text-white text-[14px] font-figtree outline-none focus:border-primary duration-300 placeholder:text-white/25"
                                />
                            </div>

                            {/* Subject */}
                            <div>
                                <label className="block text-white/80 text-[14px] font-figtree mb-2">
                                    Subject
                                </label>

                                <input
                                    type="text"
                                    name="subject"
                                    placeholder="What is this about?"
                                    required
                                    className="w-full bg-black/40 border border-white/10 rounded-[8px] px-5 py-4 text-white text-[14px] font-figtree outline-none focus:border-primary duration-300 placeholder:text-white/25"
                                />
                            </div>

                            {/* Message */}
                            <div>
                                <label className="block text-white/80 text-[14px] font-figtree mb-2">
                                    Your Message
                                </label>

                                <textarea
                                    name="message"
                                    rows={5}
                                    placeholder="Write your message here..."
                                    required
                                    className="w-full bg-black/40 border border-white/10 rounded-[8px] px-5 py-4 text-white text-[14px] font-figtree outline-none focus:border-primary duration-300 placeholder:text-white/25 resize-none"
                                ></textarea>
                            </div>

                            {/* Status Message */}
                            {status && (
                                <p className="text-[14px] font-figtree text-primary">
                                    {status}
                                </p>
                            )}

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full flex items-center justify-center gap-3 bg-primary text-black font-space font-[700] py-4 rounded-[8px] hover:bg-white duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? "Sending..." : "Send Message"}

                                <FaPaperPlane />
                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default ContactSection;
