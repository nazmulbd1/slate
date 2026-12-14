import { Link } from "react-router-dom"
import { FaArrowRight } from "react-icons/fa";
import Partner1 from "../../assets/images/rifat-img04.webp"
import Partner2 from "../../assets/images/rifat-img05.webp"
import Partner3 from "../../assets/images/rifat-img06.webp"
import Partner4 from "../../assets/images/rifat-img07.webp"
import Partner5 from "../../assets/images/rifat-img08.webp"
import customer1 from "../../assets/images/rifat-img09.webp"
import customer2 from "../../assets/images/rifat-img10.webp"
import customer3 from "../../assets/images/rifat-img11.webp"
import customer4 from "../../assets/images/rifat-img12.webp"
import Container from "../layouts/Container";
import Reveal from "../ui/Reveal";


const Partners = () => {
  return (
      <>
      <div className="bg-[#F6F7F8]">
        {/* Partners */}
        <Container>
            <Reveal className="py-16 lg:py-30 grid grid-cols-1 lg:grid-cols-2 gap-10 ps-0 lg:ps-10">
                <div className="">
                    <p className="primaryTxt font-medium">Creative Freedom</p>
                    <h3 className="headingTxt font-medium text-[30px] md:text-[38px] lg:text-[48px] pt-5 pb-9"><span className="bg-green py-1 px-2 rounded-md">Slate Template</span> <br/>Partners + Clients</h3>
                    <p className="text-[#3C4049] text-[16px] font-inter font-medium pb-10">Join our growing network of clients that are experiencing the Slate difference every day.</p>
                    <div className=" w-38  ">
                        <Link to="/pricing" className="  py-3 rounded-full bg-primary ps-3 text-white font-archivo flex text-[16px] gap-3 items-center">Learn More <FaArrowRight className=" bg-[#002E25] text-white rounded-full border "/></Link>
                    </div>
                </div>
                <div className="grid grid-cols-3 gap-4 mt-10 place-items-center">
                    <img src={Partner1} alt="Partner" className="max-w-full" />
                    <img src={Partner2} alt="Partner" className="max-w-full" />
                    <img src={Partner3} alt="Partner" className="max-w-full" />
                    <img src={Partner4} alt="Partner" className="max-w-full" />
                    <img src={Partner5} alt="Partner" className="max-w-full" />
                    <img src={Partner1} alt="Partner" className="max-w-full" />
                </div>
            </Reveal>
        </Container>
        </div>
        {/* industry leaders */}
        <Container>
        <Reveal className="container py-30">
            <div className="text-center">
                <p className="text-[#3C4049] text-[16px] font-inter">Our Blogs</p>
                <h3 className="headingTxt text-[30px] md:text-[38px] lg:text-[48px] font-medium">Loved by industry leaders <br/> See what <span className="bg-green py-1 px-2 rounded-md">customers</span> are saying.</h3>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-16 lg:mt-24">
                <div className="rounded-2xl border border-[#EBECEF]">
                    <img src={customer1} className="rounded-2xl p-1.5 max-w-full" alt="customer" />
                    <div className="p-8">
                        <h4 className="text-primary font-inter text-[20px]">Why Framer is the best website development platform!</h4>
                        <p className="primaryTxt pt-4 pb-7">World class development and built for performance, Slate will deliver to the highest standard.</p>
                        <div className="flex gap-4">
                            <img src={customer4} alt="customer" />
                            <div className="">
                                <h5 className="text-[#3C4049] text-[16px] font-inter">Dylan Meringu</h5>
                                <p className="primaryTxt">May 4, 2023<span className="px-2">.</span>8 min read</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="">
                    <div className="rounded-2xl border border-[#EBECEF] flex flex-col sm:flex-row">
                        <img src={customer2} className="rounded-2xl p-1.5 max-w-full" alt="customer" />
                        <div className="m-7">
                            <h4 className="text-primary font-inter text-[18px]">Ultimate guide to SEO for beginners</h4>
                            <p className="primaryTxt pt-4 pb-7">World class development and built for performance, Slate will deliver to the highest standard.</p>
                            <div className="flex gap-4">
                                <img src={customer4} alt="customer" />
                                <div className="">
                                    <h5 className="text-[#3C4049] text-[16px] font-inter">Dylan Meringu</h5>
                                    <p className="primaryTxt">May 4, 2023<span className="px-2">.</span>8 min read</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-2xl border border-[#EBECEF] flex flex-col sm:flex-row mt-8">
                        <img src={customer3} className="rounded-2xl p-1.5 max-w-full" alt="customer" />
                        <div className="m-7">
                            <h4 className="text-primary font-inter text-[18px]">The best no-code platforms for 2023</h4>
                            <p className="primaryTxt pt-4 pb-7">World class development and built for performance, Slate will deliver to the highest standard.</p>
                            <div className="flex gap-4">
                                <img src={customer4} alt="customer" />
                                <div className="">
                                    <h5 className="text-[#3C4049] text-[16px] font-inter">Dylan Meringu</h5>
                                    <p className="primaryTxt">May 4, 2023<span className="px-2">.</span>8 min read</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Reveal>
    </Container>
      </>
  )
}

export default Partners