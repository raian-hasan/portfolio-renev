import Image from "next/image";

const HeroSection = () => {
    return (
        <>
            <section id="home" className="bg-[url('/banner-bg.png')] bg-no-repeat bg-cover bg-center">
                <div className="container-main flex flex-col lg:flex-row items-center gap-[50px] lg:gap-[100px] xl:gap-[165px] pt-[220px] xl:pt-[140px]">

                    {/* Hero Content */}
                    <div>
                        <h4 className="text-[18px] lg:text-[24px] font-[700] text-white font-space flex gap-1">
                            <Image
                                className="w-[18px] lg:w-[25px]"
                                src="/banner-text-with.svg"
                                alt="ball"
                                width={25}
                                height={25}
                                style={{ height: "auto", width: "auto" }}
                            />

                            <span>Designing the Future of Your Brand</span>
                        </h4>

                        <h1 className="text-[40px] md:text-[70px] lg:text-[80px] text-white font-[700] font-space max-w-full lg:max-w-[670px]">
                            Web Design

                            <Image
                                className="inline-block ml-4 w-[30px] lg:w-[60px] animate-slow-spin duration-800"
                                src="/banner-fan.png"
                                alt="fan"
                                width={60}
                                height={60}
                                style={{ height: "auto" }}
                            />

                            <span className="px-[15px] py-[10px] border border-primary rounded-full inline-flex items-center mr-4">
                                <Image
                                    className="inline-block w-[130px]"
                                    src="/with-h1.png"
                                    alt="text"
                                    width={130}
                                    height={50}
                                    style={{ height: "auto" }}
                                />
                            </span>

                            And Development
                        </h1>
                    </div>

                    {/* Hero Image */}
                    <div className="hidden lg:block">
                        <Image
                            className="w-[450px] h-auto"
                            src="/hero-img.jpeg"
                            alt="Hero Image"
                            width={450}
                            height={550}
                            priority
                            style={{ height: "auto" }}
                        />
                    </div>
                </div>

                {/* Hero Images */}
                {/* <div className="container-main">

          <Image
            className="inline-block -mb-[96px] -ml-[31px] hidden xl:block z-10 hidden lg:block"
            src="/with-banner-photo.jpg"
            alt="helper"
            width={120}
            height={200}
            style={{ height: "auto" }}
          />

          <Image
            className="-z-1 w-full h-auto"
            src="/banner-photo.png"
            alt="banner"
            width={1300}
            height={600}
            style={{ height: "auto" }}
          />

        </div> */}
            </section>


        </>
    );
};

export default HeroSection;
