import OurProduct from '../components/Product/OurProduct'
import Partners from '../components/Product/Partners'
import Proposition from '../components/Product/Proposition'
import Seo from '../components/Seo'

const Product = () => {
  return (
    <>
    <Seo
      title="Product"
      description="Explore Slate's modular components, 50+ integrations, and high-performance templates."
      path="/product"
    />
    <OurProduct/>
    <Proposition />
    <Partners />
    </>
  )
}

export default Product