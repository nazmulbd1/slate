import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/scrollbar";
import logo from '../../assets/images/review-logo.png'
import dylan from '../../assets/images/review-dylan.png'
import { FaStar } from "react-icons/fa6";
import Reveal from "../ui/Reveal";


const Review = () => {
    let slider = {
    spaceBetween: 32,
    slidesPerView: 1,
    loop: true,
    autoplay : {
      delay: 5000,
      disableOnInteraction: false,
    },
    breakpoints: {
      0: { slidesPerView: 1 },
      768: { slidesPerView: 2 },
      1024: { slidesPerView: 3 },
    },
    modules: [ Autoplay ],
  }
  return (
    <div>
        <Reveal className="max-w-298 mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-30">
            <div className="mb-16">
                <p className="primaryTxt mb-5">Testimonials</p>
                <h3 className="headingTxt text-[26px] md:text-[32px] lg:text-[40px] font-medium w-full max-w-[390px]"><span className="bg-green py-1 px-2 rounded-md mr-2">Save hours</span>and build better websites.</h3>
            </div>
            <div className="">
                <Swiper {...slider}>
                    <SwiperSlide>
                        <div className="bg-white p-8 rounded-xl">
                            <img src={logo} alt='logo' />
                            <div className="bg-[#EBECEF] my-8 w-full h-0.5"></div>
                            <div className="flex gap-4">
                                <div className="">
                                    <img src={dylan} alt='' />
                                </div>
                                <div className="">
                                    <h5 className='text-primary text-[16px] font-inter'>Dylan Meringu</h5>
                                    <p className='primaryTxt'>July 27, 2023</p>
                                </div>
                            </div>
                            <p className="primaryTxt mt-9">"Slate's seamless integration with our existing tools saved us countless hours of manual work. We effortlessly connected our CRM"</p>
                            <div className="bg-[#EBECEF] my-8 w-full h-0.5"></div>
                            <div className="flex text-[#090C10] gap-1">
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaStar />
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="bg-white p-8 rounded-xl">
                            <img src={logo} alt='logo' />
                            <div className="bg-[#EBECEF] my-8 w-full h-0.5"></div>
                            <div className="flex gap-4">
                                <div className="">
                                    <img src={dylan} alt='' />
                                </div>
                                <div className="">
                                    <h5 className='text-primary text-[16px] font-inter'>Sofia Alvarez</h5>
                                    <p className='primaryTxt'>August 12, 2023</p>
                                </div>
                            </div>
                            <p className="primaryTxt mt-9">"We rebuilt our entire marketing site in a weekend. The components are clean and the design system feels genuinely premium."</p>
                            <div className="bg-[#EBECEF] my-8 w-full h-0.5"></div>
                            <div className="flex text-[#090C10] gap-1">
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaStar />
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="bg-white p-8 rounded-xl">
                            <img src={logo} alt='logo' />
                            <div className="bg-[#EBECEF] my-8 w-full h-0.5"></div>
                            <div className="flex gap-4">
                                <div className="">
                                    <img src={dylan} alt='' />
                                </div>
                                <div className="">
                                    <h5 className='text-primary text-[16px] font-inter'>Neel Hossain</h5>
                                    <p className='primaryTxt'>September 3, 2023</p>
                                </div>
                            </div>
                            <p className="primaryTxt mt-9">"Slate cut our design-to-development handoff time in half. Our team ships faster and the results look sharper than ever."</p>
                            <div className="bg-[#EBECEF] my-8 w-full h-0.5"></div>
                            <div className="flex text-[#090C10] gap-1">
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaStar />
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="bg-white p-8 rounded-xl">
                            <img src={logo} alt='logo' />
                            <div className="bg-[#EBECEF] my-8 w-full h-0.5"></div>
                            <div className="flex gap-4">
                                <div className="">
                                    <img src={dylan} alt='' />
                                </div>
                                <div className="">
                                    <h5 className='text-primary text-[16px] font-inter'>Maya Chen</h5>
                                    <p className='primaryTxt'>October 19, 2023</p>
                                </div>
                            </div>
                            <p className="primaryTxt mt-9">"From onboarding to launch the experience was effortless. Slate gave our small team the polish of a big agency."</p>
                            <div className="bg-[#EBECEF] my-8 w-full h-0.5"></div>
                            <div className="flex text-[#090C10] gap-1">
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaStar />
                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>
        </Reveal>
        <div className="w-full bg-[#F3F7F6]">
            <Reveal className="max-w-298 mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-30">
                <div className="flex flex-col gap-6 lg:flex-row lg:justify-between lg:items-end mb-12">
                    <div className="">
                        <p className="primaryTxt mb-5">Creative Freedom</p>
                <h3 className="headingTxt text-[30px] md:text-[38px] lg:text-[48px] w-full max-w-[390px] font-medium">Frequently Asked <span className="bg-green py-1 px-2 rounded-md mr-2">Questions</span></h3>
                    </div>
                    <div className="w-full max-w-[355px] bottom-0">
                        <p className='text-[#3C4049] text-[16px] font-inter '>Your success is our top priority. Our dedicated support team is here to assist you every step of the way</p>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="p-8 rounded-lg bg-white">
                        <h5 className='text-[#3C4049] text-[16px] font-inter'>Can I upgrade my subscription?</h5>
                        <p className='text-[#3C4049] text-[14px] mt-3.25 font-inter'>Absolutely! Upgrading your plan with Slate takes just a few clicks. Log into your account and head to the billing section.</p>
                    </div>
                    <div className="p-8 rounded-lg bg-white">
                        <h5 className='text-[#3C4049] text-[16px] font-inter'>Can I cancel my subscription?</h5>
                        <p className='text-[#3C4049] text-[14px] font-inter mt-3.25'>Of course! We believe in flexibility. You can cancel anytime from your account settings, with no hidden fees.</p>
                    </div>
                    <div className="p-8 rounded-lg bg-white">
                        <h5 className='text-[#3C4049] text-[16px] font-inter'>Does Slate offer a free trial period?</h5>
                        <p className='text-[#3C4049] text-[14px] font-inter mt-3.25 pr-0.5'>Yes, every plan includes a free 14-day trial so you can explore Slate before you commit.</p>
                    </div>
                    <div className="p-8 rounded-lg bg-white">
                        <h5 className='text-[#3C4049] text-[16px] font-inter'>How long does setup take?</h5>
                        <p className='text-[#3C4049] text-[14px] font-inter mt-3.25'>Most teams are live within a single afternoon using our prebuilt, ready-to-drop-in components.</p>
                    </div>
                    <div className="p-8 rounded-lg bg-white">
                        <h5 className='text-[#3C4049] text-[16px] font-inter'>Do you offer discounts for startups?</h5>
                        <p className='text-[#3C4049] text-[14px] font-inter mt-3.25 pr-0.5'>Yes, we offer special pricing for early-stage startups and non-profit organizations. Contact us to learn more.</p>
                    </div>
                    <div className="p-8 rounded-lg bg-white">
                        <h5 className='text-[#3C4049] text-[16px] font-inter'>Is my data secure with Slate?</h5>
                        <p className='text-[#3C4049] text-[14px] font-inter mt-3.25 pr-0.5'>Absolutely. All data is encrypted in transit and at rest, and Slate is fully SOC 2 compliant.</p>
                    </div>
                </div>
            </Reveal>
        </div>
    </div>
  )
}

export default Review