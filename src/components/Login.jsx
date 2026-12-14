import { useState } from 'react';
import Container from './layouts/Container'
import { FcGoogle } from "react-icons/fc";
import { FaTwitter } from "react-icons/fa6";
import bbbbb from '../assets/images/footerLogo.webp'
import Backgr from '../assets/images/YKX00qAsgJpmOM4mzoqt8kZLAgs.svg.png'
import Backg from '../assets/images/WzWGW3CgEZyoaUVrXzt0bW9FU.png.png'
import Back from '../assets/images/NEtHJDwruTYfTUuFfKiw5sp8xM.svg.png'
import { Link } from 'react-router-dom';
import Seo from './Seo';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    setStatus(`Welcome back! Signed in as ${email.trim()}.`);
    setPassword('');
  };

  return (
    <div className="pb-16 lg:pb-24">
      <Seo
        title="Sign In"
        description="Sign in to your Slate account to manage projects, templates, and team workflows."
        path="/login"
      />
         <Container>
            <div className="flex flex-col gap-10 mt-12 lg:flex-row lg:justify-between lg:mt-[80px]">
            <div className="w-full max-w-[376px]">
                <p className="font-inter font-medium text-[14px] text-[#9EA2AD]">Login</p>
                <h2 className="font-archivo font-medium text-[32px] text-black pb-[30px]">Welcome to Slate!</h2>

                <button
                  type="button"
                  onClick={() => setStatus('Google sign-in is available in live workspace builds.')}
                  className="w-full flex justify-center items-center bg-[#F6F7F8] mb-[16px] py-[12px] rounded-[50px] cursor-pointer hover:bg-gray-300/50 duration-150"
                >
                    <span className="flex items-center gap-2.5 font-inter font-medium text-[14px]"><FcGoogle className="w-[24px] h-[24px] text-[#090C10] "/> Continue with Google</span>
                </button>

                <button
                  type="button"
                  onClick={() => setStatus('Twitter sign-in is available in live workspace builds.')}
                  className="w-full flex justify-center items-center bg-[#F6F7F8] py-[12px] mb-[31px] rounded-[50px] cursor-pointer hover:bg-gray-300/50 duration-150 "
                >
                    <span className="flex items-center gap-2.5 font-inter font-medium text-[14px]"><FaTwitter className="w-[24px] h-[24px] text-[#1DA1F2]" /> Continue with Twitter</span>
                </button>

                    <div className="flex items-center justify-center gap-4 mb-[30px]">
                    <div className="w-40 h-[2px] bg-[#bdbaba]"></div>

                    <span className="text-lg font-semibold">
                        or
                    </span>

                    <div className="w-40 h-[2px] bg-[#bdbaba]"></div>
                    </div>

                    <form onSubmit={handleSubmit}>
                      <input
                        className="py-[17px] px-[18px] rounded-[50px] mb-[24px] w-full bg-[#F6F7F8]"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email"
                        aria-label="Email"
                      />

                      <input
                        className="py-[17px] px-[18px] rounded-[50px] w-full bg-[#F6F7F8]"
                        type="password"
                        required
                        minLength={6}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password"
                        aria-label="Password"
                      />

                      <button
                        type="submit"
                        className="bg-[black] text-[white] mb-[24px] w-full py-[17px] mt-[30px] rounded-[50px] font-inter font-semibold text-[14px] hover:bg-black/80 duration-150 cursor-pointer"
                      >
                        Login
                      </button>
                    </form>

                    {status && (
                      <p role="status" className="mb-6 rounded-xl bg-[#EAF4EF] px-4 py-3 text-sm font-inter text-[#002E25]">
                        {status}
                      </p>
                    )}

                    <Link to='/registration' className="font-inter font-medium text-[14px]">Don’t have an account?  <span className="font-inter font-medium text-[14px] text-[#9EA2AD]">Register</span> </Link>

            </div>
            <div>
                <div className="w-full max-w-[466px]">
                    <img className="mb-[17px]" src={bbbbb} alt="Slate" />
                    <h2 className="font-inter pb-[12px] font-medium text-[20px]">Slate Login:</h2>
                    <p className="font-inter font-medium text-[16px] pb-[80px] text-[#2B2F36]">Your success is our top priority. Our dedicated support team is 
                        here to assist you every step of the way. </p>

                       <div className="relative max-w-full">
                         <img className="absolute top-[20px] left-0 hidden sm:block" src={Backgr} alt="" />
                         <img className="max-w-full h-auto" src={Backg} alt="Slate dashboard preview" />
                         <img className="absolute top-[170px] left-[-140px] hidden sm:block" src={Back} alt="" />
                       </div>
                </div>
            </div>
            </div>
        </Container>
    </div>
  )
}

export default Login
