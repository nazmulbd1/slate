import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/scrollbar";
import { Autoplay } from "swiper/modules";
import { SiEvernote, SiSlack, SiFigma, SiNotion } from "react-icons/si";
import Creative from "../../assets/images/rifat-img01.webp"
import Container from "../layouts/Container";
import Reveal from "../ui/Reveal";

const integrations = [
  {
    name: "Evernote",
    description: "Capture notes, clip the web and keep every idea organised in one place.",
    Icon: SiEvernote,
  },
  {
    name: "Slack",
    description: "Keep teams aligned with instant updates and seamless channel workflows.",
    Icon: SiSlack,
  },
  {
    name: "Figma",
    description: "Sync design systems and ship pixel-perfect layouts without handoff friction.",
    Icon: SiFigma,
  },
  {
    name: "Notion",
    description: "Connect docs, roadmaps and project trackers directly to your Slate workspace.",
    Icon: SiNotion,
  },
];


const OurProduct = () => {
    let slider1 = {
    spaceBetween: 30,
    slidesPerView: 1,
    breakpoints: {
      0: { slidesPerView: 1 },
      640: { slidesPerView: 2 },
      1024: { slidesPerView: 3 },
    },
    loop: true,
    autoplay : {
      delay: 5000,
      disableOnInteraction: false,
    },
    modules: [ Autoplay ],
  }
  return (
    <div className="bg-bg w-full pt-30">
      <Container>
        <div className="pb-9">
            <p className="primaryTxt text-center font-medium">Our Product</p>
            <h2 className="headingTxt font-medium text-[36px] sm:text-[48px] lg:text-[72px] text-center">We’re on a <span className="bg-green py-1 px-2 rounded-md">mission to</span> <br/> power customers.</h2>
            <p className="text-[#3C4049] text-[18px] text-center">World class development and built for performance, Slate <br/> will deliver each and every time.</p>
        </div>
        <div className="w-full mb-20 mt-10 mx-auto">
            <Swiper {...slider1}>
                {integrations.map(({ name, description, Icon }) => (
                  <SwiperSlide key={name}>
                    <div className="bg-white p-6 rounded-xl w-full max-w-80 mx-auto h-full">
                        <Icon className="text-[#002E25] bg-green p-2 rounded-lg text-[40px]" />
                        <h4 className="pt-5 pb-2 font-medium text-primary">{name}</h4>
                        <p className="primaryTxt">{description}</p>
                    </div>
                  </SwiperSlide>
                ))}
            </Swiper>
        </div>
        <Reveal className="pt-20 pb-16">
            <div className="flex flex-col gap-8 lg:flex-row lg:justify-between">
                <div className="">
                    <p className="primaryTxt font-medium">Creative Freedom</p>
                    <h3 className="headingTxt font-medium text-[26px] md:text-[32px] lg:text-[40px] w-full max-w-[500px] py-5"><span className="bg-green py-1 px-2 rounded-md">Easy to edit</span> and customize for your own projects.</h3>
                    <p  className="primaryTxt font-medium w-full max-w-[480px]">Whatever you need, Slate is built with solutions in mind. Need to customize further - no problem. </p>
                </div>
                <div className="">
                    <img src={Creative} alt='Creative' className="max-w-full h-auto" />
                </div>
            </div>
        </Reveal>
      </Container>
    </div>
  )
}

export default OurProduct