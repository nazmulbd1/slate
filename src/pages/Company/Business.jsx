import Emoji1 from '../../assets/images/Company_pic/Emoji1.webp'
import Emoji2 from '../../assets/images/Company_pic/Emoji2.webp'
import Emoji3 from '../../assets/images/Company_pic/Emoji3.webp'
import Container from '../../components/layouts/Container'
import Reveal from '../../components/ui/Reveal'

export const Business = () => {
  return (
    <>
    
    <Container>

  
      <Reveal className="main mb-[120px]">
        <div className="text-center ">
          <h6 className="font-inter text-[16px] font-medium">Our Values</h6>
          <h4 className="font-archivo text-[30px] md:text-[38px] lg:text-[48px] font-medium text-center">
            Business lead by
          </h4>
          <div className="mx-auto mb-[56px] text-center w-full max-w-[350px] bg-green pl-[8px] pr-[6px] pb-2.5 rounded-lg font-archivo text-[30px] md:text-[38px] lg:text-[48px] font-medium text-center">
            <h3 className="">our principles</h3>
          </div>
        </div>

        <div className='flex flex-col items-center gap-7 md:flex-row md:flex-wrap md:justify-center'>
          <div className=' w-full max-w-[332px] p-6  shadow-md rounded-lg'>
            <div className='items-center text-center'>
               <img src={Emoji1} alt="Emoji1"  className='mx-auto mb-[32px] mt-[40px]'/>
               <h3 className='font-inter text-[20px] font-medium mb-[19px]'>Passion</h3>
               <p className=' w-full max-w-[255px] mx-auto font-inter text-[14px] font-normal'>We are driven by your success. Every feature is crafted with care, so Slate delivers on your goals each and every time.</p>
            </div>
          </div>
          <div className=' w-full max-w-[332px] p-6  shadow-md rounded-lg'>
            <div className='items-center text-center'>
               <img src={Emoji2} alt="Emoji2"  className='mx-auto mb-[32px] mt-[40px]'/>
               <h3 className='font-inter text-[20px] font-medium mb-[19px]'>Transparency</h3>
               <p className=' w-full max-w-[255px] mx-auto font-inter text-[14px] font-normal'>No hidden costs or surprises. We share progress early and keep every decision open, clear and honest.</p>
            </div>
          </div>
          <div className=' w-full max-w-[332px] p-6  shadow-md rounded-lg'>
            <div className='items-center text-center'>
               <img src={Emoji3} alt="Emoji3"  className='mx-auto mb-[32px] mt-[40px]'/>
               <h3 className='font-inter text-[20px] font-medium mb-[19px]'>Customer Focus</h3>
               <p className=' w-full max-w-[255px] mx-auto font-inter text-[14px] font-normal'>You come first. Every refinement is guided by real customer feedback, so Slate keeps delivering lasting value.</p>
            </div>
          </div>
        </div>
      </Reveal>
    </Container>
    </>
  );
}
