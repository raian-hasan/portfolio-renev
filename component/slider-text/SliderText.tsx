
import Image from "next/image";

const services = [
    "Frontend Development",
    "React & Next.js",
    "Responsive Web Design",
    "UI Development",
    "API Integration",
    "Modern Web Experiences",
];



export default function SliderText() {
    return (
        <section>
            <div className="overflow-hidden whitespace-nowrap bg-primary py-[15px] sm:py-[20px] lg:py-[25px] font-space">

                <div className="flex w-max animate-marquee uppercase">

                    {/* First Group */}
                    <div className="flex shrink-0 items-center">
                        {services.map((service, index) => (
                            <h3
                                key={index}
                                className="flex items-center gap-[25px] sm:gap-[35px] lg:gap-[50px] px-5 sm:px-7 lg:px-8"
                            >
                                <span className="text-[20px] text-black sm:text-[24px] lg:text-[28px] font-[700]">
                                    {service}
                                </span>

                                <Image
                                    className="w-[24px] sm:w-[28px] lg:w-[33px] h-auto shrink-0"
                                    src="/animation-eliment.png"
                                    alt=""
                                    width={33}
                                    height={32}
                                />
                            </h3>
                        ))}
                    </div>

                    {/* Duplicate Group */}
                    <div className="flex shrink-0 items-center" aria-hidden="true">
                        {services.map((service, index) => (
                            <h3
                                key={index}
                                className="flex items-center gap-[25px] sm:gap-[35px] lg:gap-[50px] px-5 sm:px-7 lg:px-8"
                            >
                                <span className="text-[20px] text-black sm:text-[24px] lg:text-[28px] font-[700]">
                                    {service}
                                </span>

                                <Image
                                    className="w-[24px] sm:w-[28px] lg:w-[33px] h-auto shrink-0"
                                    src="/animation-eliment.png"
                                    alt=""
                                    width={33}
                                    height={32}
                                />
                            </h3>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    )
}
