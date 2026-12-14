import Container from '../../components/layouts/Container'
import Reveal from '../../components/ui/Reveal'
import Dylan from '../../assets/images/Company_pic/Dylan.webp'
import DylanText from '../../assets/images/Company_pic/DylanText.webp'
import Fig from '../../assets/images/Company_pic/Fig.webp'
import FigText from '../../assets/images/Company_pic/FigText.webp'
import Cecilia from '../../assets/images/Company_pic/Cecilia.webp'
import CeciliaText from '../../assets/images/Company_pic/Ceciliatext.webp'
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { RiInstagramFill } from "react-icons/ri";


export const Team = () => {
  return (
    <>
    <Container>
              <Reveal className="main mb-[120px]">
                <div className="text-center ">
                  <h6 className="font-inter text-[16px] font-medium">Our Team</h6>
                  <h4 className="font-archivo text-[30px] md:text-[38px] lg:text-[48px] font-medium text-center">
                    Meet the people
                  </h4>
                  <div className="mx-auto mb-[56px] text-center w-full max-w-[350px] bg-green pl-[8px] pr-[6px] pb-2.5 rounded-lg font-archivo text-[30px] md:text-[38px] lg:text-[48px] font-medium text-center">
                    <h3 className="">behind Slate</h3>
                  </div>
                </div>
        
                <div className='flex flex-col items-center gap-10 md:flex-row md:flex-wrap md:justify-center'>
                  
                    <div className='items-center text-center'>
                       <img src={Dylan} alt="Dylan"  className='max-w-full mb-[32px] mt-[40px]'/>
                       <img src={DylanText} alt="DylanText" />
                       <div className='flex gap-[12px] justify-center mt-[24px]'> 
                       <a href='https://www.facebook.com' target='_blank' rel='noreferrer' aria-label="Dylan on Facebook"><FaFacebook  className='w-[40px] h-[40px] rounded-full py-3 px-3 inset-ring'/></a> 
                       <a href='https://twitter.com' target='_blank' rel='noreferrer' aria-label="Dylan on Twitter"><FaTwitter className='w-[40px] h-[40px] rounded-full py-3 px-3 inset-ring'/></a>  
                       <a href='https://www.instagram.com' target='_blank' rel='noreferrer' aria-label="Dylan on Instagram"><RiInstagramFill className='w-[40px] h-[40px] rounded-full py-3 px-3 inset-ring'/> </a> 
                       </div>
                    </div>
                  
                
                    <div className='items-center text-center'>
                       <img src={Fig} alt="Fig"  className='max-w-full mb-[32px] mt-[40px]'/>
                      <img src={FigText} alt="FigText" />
                       <div className='flex gap-[12px] justify-center mt-[24px]'> 
                       <a href='https://www.facebook.com' target='_blank' rel='noreferrer' aria-label="Fig on Facebook"><FaFacebook  className='w-[40px] h-[40px] rounded-full py-3 px-3 inset-ring'/></a> 
                       <a href='https://twitter.com' target='_blank' rel='noreferrer' aria-label="Fig on Twitter"><FaTwitter className='w-[40px] h-[40px] rounded-full py-3 px-3 inset-ring'/></a> 
                       <a href='https://www.instagram.com' target='_blank' rel='noreferrer' aria-label="Fig on Instagram"><RiInstagramFill className='w-[40px] h-[40px] rounded-full py-3 px-3 inset-ring'/> </a> 
                       </div>
                    </div>


                    <div className='items-center text-center'>
                       <img src={Cecilia} alt="Cecilia"  className='max-w-full mb-[32px] mt-[40px]'/>
                       <img src={CeciliaText} alt="CeciliaText" />
                       <div className='flex gap-[12px] justify-center mt-[24px]'> 
                       <a href='https://www.facebook.com' target='_blank' rel='noreferrer' aria-label="Cecilia on Facebook"><FaFacebook  className='w-[40px] h-[40px] rounded-full py-3 px-3 inset-ring'/></a> 
                       <a href='https://twitter.com' target='_blank' rel='noreferrer' aria-label="Cecilia on Twitter"><FaTwitter className='w-[40px] h-[40px] rounded-full py-3 px-3 inset-ring'/></a> 
                       <a href='https://www.instagram.com' target='_blank' rel='noreferrer' aria-label="Cecilia on Instagram"><RiInstagramFill className='w-[40px] h-[40px] rounded-full py-3 px-3 inset-ring'/> </a> 
                       </div>
                    </div>
                 

                </div>
              </Reveal>
    </Container>
    </>
  )
}
