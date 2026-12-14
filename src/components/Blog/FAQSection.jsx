import Container from '../layouts/Container'
import Reveal from '../ui/Reveal'

const FAQSection = () => {
  return (
    <div className='bg-gray-100'>
      <Container>
        <Reveal className='py-16 lg:py-30'>
          <div className='primaryTxt font-medium'>
            Creative Freedom
          </div>
          <div className='pt-2 pb-10 flex flex-col gap-6 lg:flex-row lg:justify-between lg:items-center'>
            <h2 className='headingTxt text-[30px] md:text-[38px] lg:text-[48px] font-medium max-w-[600px]'>Frequently Asked <span className='bg-green px-3 py-1'>Questions</span></h2>
            <p className='primaryTxt text-[16px] font-normal max-w-[360px] pt-0 lg:pt-15'>Your success is our top priority. Our dedicated support team is here to assist you every step of the way</p>
          </div>
          {/* ===== FAQ items ===== */}
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8 pb-8'>
            <div className='bg-white rounded-lg shadow-md overflow-hidden p-6'>
              <h3 className='font-inter font-medium text-[16px] pb-4'>Can I upgrade my subscription?</h3>
              <p className='primaryTxt font-normal max-w-[300px]'>Absolutely! Upgrading your plan with Slate takes just a few clicks. Log into your account and head to the billing section.</p>
            </div>
            <div className='bg-white rounded-lg shadow-md overflow-hidden p-6'>
              <h3 className='font-inter font-medium text-[16px] pb-4'>Can I cancel my subscription?</h3>
              <p className='primaryTxt font-normal max-w-[300px]'>Of course! We believe in flexibility. You can cancel anytime from your account settings, with no hidden fees.</p>
            </div>
            <div className='bg-white rounded-lg shadow-md overflow-hidden p-6'>
              <h3 className='font-inter font-medium text-[16px] pb-4'>Does Slate offer a free trial period?</h3>
              <p className='primaryTxt font-normal max-w-[320px]'>Yes, every plan includes a free 14-day trial so you can explore Slate before you commit.</p>
            </div>
          </div>
          {/* ====== FAQ items ===== */}
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            <div className='bg-white rounded-lg shadow-md overflow-hidden p-6'>
              <h3 className='font-inter font-medium text-[16px] pb-4'>How long does setup take?</h3>
              <p className='primaryTxt font-normal max-w-[300px]'>Most teams are live within a single afternoon using our prebuilt, ready-to-drop-in components.</p>
            </div>
            <div className='bg-white rounded-lg shadow-md overflow-hidden p-6'>
              <h3 className='font-inter font-medium text-[16px] pb-4'>Do you offer discounts for startups?</h3>
              <p className='primaryTxt font-normal max-w-[300px]'>Yes, we offer special pricing for early-stage startups and non-profit organizations. Contact us to learn more.</p>
            </div>
            <div className='bg-white rounded-lg shadow-md overflow-hidden p-6'>
              <h3 className='font-inter font-medium text-[16px] pb-4'>Is my data secure with Slate?</h3>
              <p className='primaryTxt font-normal max-w-[320px]'>Absolutely. All data is encrypted in transit and at rest, and Slate is fully SOC 2 compliant.</p>
            </div>
          </div>
        </Reveal>
      </Container>
    </div>
  )
}

export default FAQSection