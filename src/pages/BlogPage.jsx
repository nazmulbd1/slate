import FAQSection from "../components/Blog/FAQSection"
import LatestArticles from "../components/Blog/LatestArticles"
import SlateArticles from "../components/Blog/SlateArticles"
import Seo from "../components/Seo"


const BlogPage = () => {
  return (
    <>
      <Seo title="Blog" description="Guides, product updates and stories from the Slate team." path="/blog" />
      <LatestArticles />
      <SlateArticles />
      <FAQSection />
    </>
  )
}

export default BlogPage