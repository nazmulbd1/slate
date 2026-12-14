import { Routes, Route, Link } from "react-router-dom";
import Home from './pages/Home';
import MainLayout from "./components/layouts/MainLayout";
import Product from "./pages/Product";
import Pricing from "./pages/Pricing";
import { CompanyLayout } from "./pages/Company/CompanyLayout";
import Regestration from "./components/Regestration";
import Login from "./components/Login";
import BlogPage from "./pages/BlogPage";
import Seo from "./components/Seo";
import Container from "./components/layouts/Container";

function NotFound() {
  return (
    <div className="py-24 bg-[#F6F7F8]">
      <Seo title="Page Not Found" description="The page you are looking for could not be found." />
      <Container className="text-center">
        <p className="font-inter text-sm font-medium text-[#585D69] mb-3">404</p>
        <h1 className="font-archivo text-[36px] sm:text-[48px] font-medium text-[#002E25] mb-4">
          Page not found
        </h1>
        <p className="font-inter text-[#3C4049] max-w-md mx-auto mb-8">
          The page you are looking for doesn’t exist or may have been moved.
        </p>
        <Link
          to="/"
          className="inline-block px-6 py-3 rounded-full bg-[#002E25] text-white font-inter text-sm font-medium hover:bg-[#003d30] transition-colors"
        >
          Back to Home
        </Link>
      </Container>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path='/product' element={<Product />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/Company" element={<CompanyLayout />} />
        <Route path='/registration' element={<Regestration/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/blog' element={<BlogPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App
