import Container from '../../components/layouts/Container'
import Google from '../../assets/images/Company_pic/Google.webp'
import CompanyBanner from '../../assets/images/Company_pic/CompanyBanner.webp'
import { IoStar } from "react-icons/io5";
import { Creative } from './Creative';
import { Business } from './Business';
import { Slate } from './Slate';
import { Team } from './Team';
import { Offices } from './Offices';
import Reveal from '../../components/ui/Reveal';
import Seo from '../../components/Seo';

export const CompanyLayout = () => {
  return (
    <>
      <Seo
        title="Company"
        description="Learn about Slate's mission, values, leadership team, and global offices."
        path="/Company"
      />
      <div className='bg-[#F3F7F6] pt-25'>
        <Container>
          <div className='flex flex-col gap-8 lg:flex-row lg:justify-between'>
            <div>
              <h4 className='font-inter text-[14px] font-medium '>Slate Our Story </h4>
              <h3 className='text-[36px] sm:text-[48px] lg:text-[72px] font-archivo font-medium '>We’re on a <span className='bg-green py-1 px-3 rounded-lg'>mission to</span></h3>
              <h3 className='text-[36px] sm:text-[48px] lg:text-[72px] font-archivo font-medium '>power customers.</h3>
            </div>

            <div className='items-center justify-center mt-2 lg:mt-[100px]'>
              <p className='font-inter text-[#3C4049] text-[18px] font-normal text-base w-full max-w-[350px] mb-[32px]'>World class development and built for performance, Slate will deliver every time.</p>
              <div className='flex flex-wrap items-center gap-3'>
                <img src={Google} alt="Google" />
                <div className='flex gap-1'>
                  <IoStar /> <IoStar /> <IoStar /> <IoStar /> <IoStar />
                </div>
                <h6 className='font-inter text-[16px] text-[#9EA2AD]'> <span className='text-[#090C10]'>4.4</span>/5 - from 76 reviews</h6>
              </div>
            </div>
          </div>

          <Reveal className='mt-[56px] mb-16 lg:mb-[120px]'>
            <img src={CompanyBanner} alt="CompanyBanner" className='w-full h-auto rounded-xl' />
          </Reveal>

          <Reveal className='flex flex-col gap-8 lg:flex-row lg:justify-between'>
            <div className='text-[30px] md:text-[38px] lg:text-[48px] font-archivo font-medium'>
              <h3 className='bg-green pl-2 pb-[10px] pr-[7px] rounded-lg'>Supporting smart </h3>
              <h3>business globally</h3>
            </div>
            <div className='max-w-[527px] font-inter text-[16px] font-normal text-[#090C10]'>
              <div className='mb-[28px]'>Say goodbye to scattered tasks and inefficiencies. Slate simplifies your workflow, providing a centralized hub where you can seamlessly manage projects, tasks, and communication. Boost productivity, stay organized, and achieve more with ease.</div>
              <p className='w-full max-w-[530px]'>Slate is designed to unleash your creative potential. Whether you're a marketer, designer, or developer, our intuitive interface and robust features enable you to bring your ideas to life. From creating stunning visuals to crafting engaging content, let your creativity shine with Slate.</p>
            </div>
          </Reveal>
        </Container>
      </div>

      {/* Others All Section */}
      <Creative />
      <Business />
      <Slate />
      <Team />
      <Offices />
    </>
  )
}
