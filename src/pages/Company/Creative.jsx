import CompanyBanner1 from '../../assets/images/Company_pic/CompanyBanner1.webp'
import Sign from '../../assets/images/Company_pic/Sign.webp'
import { FaRegArrowAltCircleRight } from "react-icons/fa";
import { Link } from 'react-router-dom';
import Container from '../../components/layouts/Container';
import Reveal from '../../components/ui/Reveal';

export const Creative = () => {
  return (
    <>
            <Container className='pb-20 lg:pb-40'>
            <div className='flex flex-col gap-5 justify-self-end  pt-5'>
                <span className='max-w-[527px] font-inter text-[16px]  font-normal text-[#090C10]'>
                    Great design is more than good looks. Slate pairs clean, modern interfaces
                     with robust, high-performance development so every page feels effortless.
                </span>
                <span className='max-w-[427px] font-inter text-[16px]  font-normal text-[#090C10]'>
                    From colour and typography to layouts and components, every section is fully
                     customizable — ship a polished experience that stays true to your brand.
                </span>
            </div>
        </Container>
    <Reveal as="section">
    <Container className="main flex flex-col lg:flex-row lg:justify-center gap-8 lg:gap-0 mb-20 lg:mb-[160px]">
         <div>
            <h6 className="font-inter font-medium text-[14px]">Creative Freedom</h6>
             <h4 className="font-archivo font-medium text-[26px] md:text-[32px] lg:text-[40px]"><span className='bg-green pl-2 pr-[6px] pb-[9px] rounded-lg'>Build a solution</span> that wins</h4>
             <h4 className="font-archivo font-medium text-[26px] md:text-[32px] lg:text-[40px] mb-[26px]">you more customers.</h4>
             <p className='w-full max-w-[457px] mb-[34px] font-inter font-normal text-[16px] text-[#3C4049]'>World class development and built for performance, Slate will deliver to the highest standard, every time.</p>

             <div className='flex mb-[28px] gap-2 text-[#002E25] font-inter text-[14px] font-medium'>
                <img src={Sign} alt="Sign" />
                <p>Beautiful sections</p>
             </div>
             <div className='flex mb-[28px] gap-2 text-[#002E25] font-inter text-[14px] font-medium'>
                <img src={Sign} alt="Sign" />
                <p>Suited to many businesses</p>
             </div>
             <div className='flex mb-[84px] gap-2 text-[#002E25] font-inter text-[14px] font-medium'>
                <img src={Sign} alt="Sign" />
                <p>Easily customized</p>
             </div>
             
             <Link to="/registration" className='inline-flex gap-2 items-center py-3 px-10 bg-black text-white rounded-full hover:bg-black/85 transition-colors'>Get Started <FaRegArrowAltCircleRight /> </Link>
         </div>

         <div>
            <img src={CompanyBanner1} alt="CompanyBanner1" className='max-w-full h-auto' />
         </div>
    </Container>
    </Reveal>
    
    
    </>
  )
}
