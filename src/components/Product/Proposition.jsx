import { useState } from "react";
import { RiGlobeLine } from "react-icons/ri";
import { MdLightbulbOutline } from "react-icons/md";
import { LuMessageSquareMore } from "react-icons/lu";
import { CiClock2 } from "react-icons/ci";
import performance from "../../assets/images/rifat-img02.webp";
import { Link, useNavigate } from "react-router-dom";
import productivity from "../../assets/images/rifat-img03.webp";
import { FaRegArrowAltCircleRight ,FaDribbble ,FaArrowRight} from "react-icons/fa";
import { FaDiscord } from "react-icons/fa6";
import { IoLogoGooglePlaystore } from "react-icons/io5";
import Container from "../../components/layouts/Container";
import Reveal from "../ui/Reveal";


const Proposition = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleJourneySubmit = (e) => {
    e.preventDefault();
    navigate("/registration", { state: { name: name.trim(), email: email.trim() } });
  };

  return (
    <Container className="bg-white">
        {/* Passion */}
        <Reveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 my-16 lg:my-25">
            <div className="">
                <div className="flex">
                    <span className="bg-[#F6F7F8] rounded-full w-14 h-14 flex items-center justify-center">
                        <RiGlobeLine className="text-3xl"/>
                    </span>
                </div>
                <div className="">
                    <h4 className="text-[20px] text-[#3C4049] font-inter my-5">Passion</h4>
                    <p className="primaryTxt">Your success is our passion. We are here to help and support every step of the way.</p>
                </div>
            </div>
            <div className="">
                <div className="flex">
                    <span className="bg-[#F6F7F8] rounded-full w-14 h-14 flex items-center justify-center">
                        <MdLightbulbOutline className="text-3xl"/>
                    </span>
                </div>
                <div className="">
                    <h4 className="text-[20px] text-[#3C4049] font-inter my-5">Transparency</h4>
                    <p className="primaryTxt mr-5">The transparency of our data will help you make the informed decisions you need to.</p>
                </div>
            </div>
            <div className="">
                <div className="flex">
                    <span className="bg-[#F6F7F8] rounded-full w-14 h-14 flex items-center justify-center">
                        <LuMessageSquareMore className="text-3xl"/>
                    </span>
                </div>
                <div className="">
                    <h4 className="text-[20px] text-[#3C4049] font-inter my-5">Customer Focus</h4>
                    <p className="primaryTxt">No matter the problem, big or small - our team of experts are here to help and guide you.</p>
                </div>
            </div>
            <div className="">
                <div className="flex">
                    <span className="bg-[#F6F7F8] rounded-full w-14 h-14 flex items-center justify-center">
                        <CiClock2 className="text-3xl"/>
                    </span>
                </div>
                <div className="">
                    <h4 className="text-[20px] text-[#3C4049] font-inter my-5">Slate Principles</h4>
                    <p className="primaryTxt">World class development and built for performance, Slate will deliver each and every time.</p>
                </div>
            </div>
        </Reveal>
        {/* Slate journey */}
        <Reveal className="flex flex-col gap-10 py-16 lg:flex-row lg:justify-between lg:py-30">
            <div className="">
                <p className="primaryTxt font-medium">Creative Freedom</p>
                <h3 className="headingTxt font-medium text-[26px] md:text-[32px] lg:text-[40px] py-5">Start your<span className="bg-green mx-2 py-1 px-2 rounded-md">Slate</span> <br />journey here.</h3>
                <p  className="primaryTxt font-medium pb-10">World class development and built for performance, Slate will deliver each and every time. </p>
                <form onSubmit={handleJourneySubmit} className="flex flex-col gap-4 max-w-[304px]">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Name"
                      className="w-full rounded-full p-4 outline-none bg-[#F6F7F8] placeholder:text-[#585D69]"
                    />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Company Email"
                      className="w-full rounded-full p-4 outline-none bg-[#F6F7F8] placeholder:text-[#585D69]"
                    />
                    <button
                      type="submit"
                      className="w-full py-4 rounded-full text-white bg-black hover:bg-black/85 transition-colors font-inter font-medium cursor-pointer"
                    >
                      Get Started
                    </button>
                    <p className="text-[#9EA2AD] text-[14px] font-inter font-medium mt-4">14 day trial – No credit card required</p>
                </form>
            </div>
            <div className="">
                <img src={performance} alt="performance" className="max-w-full h-auto" />
            </div>
        </Reveal>
        {/* productivity */}
        <Reveal className="bg-[#F6F7F8] w-full rounded-2xl">
            <div className="p-6 sm:p-10 lg:py-22 lg:px-25 flex flex-col gap-8 lg:flex-row lg:justify-between lg:items-center">
                <div className="pr-0 lg:pr-40">
                    <h3 className="text-primary text-[26px] md:text-[32px] lg:text-[40px] font-medium font-archivo">Make productivity easier with 50+ Integrations</h3>
                    <p className="text-[#3C4049] text-[16px] font-inter pt-6.5">Seamless integrations with uninterrupted service. You can trust Slate to deliver every time. </p>
                    <div className="flex mt-8">
                    <Link to="/pricing" className="flex gap-2 px-5 py-2.5 items-center rounded-full bg-black hover:bg-black/85 transition-colors text-white">Learn More <FaRegArrowAltCircleRight /></Link>
                    </div>
                </div>
                <div className="h-[232px] ">
                    <img src={productivity} alt="productivity" className="max-w-full h-auto" />
                </div>
            </div>
        </Reveal>
        {/* social media */}
        <Reveal className="grid grid-cols-1 md:grid-cols-3 mb-16 mt-8 gap-8">
            <div className="p-8 border border-[#EBECEF] rounded-bl-2xl rounded-md">
                <div className="flex justify-between items-baseline">
                    <div className="flex items-center gap-4 mb-5">
                        <FaDiscord />
                        <h5>Discord</h5>
                    </div>
                    <div className="p-1 bg-bg rounded-full">
                        <FaArrowRight />
                    </div>
                </div>
                <p className="primaryTxt">Integrate your favourite platforms with Slate in seconds. Seamless uninterrupted service.</p>
            </div>
            <div className="p-8 border border-[#EBECEF] rounded-bl-2xl rounded-md">
                <div className="flex justify-between items-baseline">
                    <div className="flex items-center gap-4 mb-5">
                        <FaDribbble />
                        <h5>Dribbble</h5>
                    </div>
                    <div className="p-1 bg-bg rounded-full">
                        <FaArrowRight />
                    </div>
                </div>
                <p className="primaryTxt">Integrate your favourite platforms with Slate in seconds. Seamless uninterrupted service.</p>
            </div>
            <div className="p-8 border border-[#EBECEF] rounded-bl-2xl rounded-md">
                <div className="flex justify-between items-baseline">
                    <div className="flex items-center gap-4 mb-5">
                        <IoLogoGooglePlaystore />
                        <h5>Play Store</h5>
                    </div>
                    <div className="p-1 bg-bg rounded-full">
                        <FaArrowRight />
                    </div>
                </div>
                <p className="primaryTxt">Integrate your favourite platforms with Slate in seconds. Seamless uninterrupted service.</p>
            </div>
        </Reveal>
    </Container>
  )
}

export default Proposition