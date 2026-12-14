import Priceplan from '../components/Pricing/Priceplan'
import Review from '../components/Pricing/Review'
import PricingSection from '../components/Pricing/PricingSection'
import Seo from '../components/Seo'
const Pricing = () => {
  return (
    <>
    <Seo title="Pricing" description="Simple, transparent pricing for teams of every size. Save hours with Slate." path="/pricing" />
    <PricingSection/>
    <Priceplan/>
    <Review/>
    </>
  )
}

export default Pricing