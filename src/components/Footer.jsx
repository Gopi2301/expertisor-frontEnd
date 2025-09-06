import React from 'react';
import { FaYoutube, FaTwitter, FaFacebookF, FaLinkedinIn, FaInstagram } from 'react-icons/fa';
import { SiGoogleplay, SiAppstore } from 'react-icons/si';
import { assets } from '../assets/assets';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-black text-white px-3 sm:px-14 lg:px-20 mt-12 mb-6">
      <div>
        <div>
          <hr className='border-[#353535]' />
          <div className='grid grid-cols-6 gap-4 items-center py-10'>
            <div className='col-span-6  md:col-span-4'>
              <img src={assets.logo_ex} alt="" />
              <p className='font-inter font-normal text-[14px] leading-[20px] tracking-normal mt-4'>Expertisor is the first Creator-Mentor platform, built by two passionate, college-broken minds with a mission to connect students with their favorite YouTubers and creators for real mentorship. </p>
              <p className='mt-4 font-inter font-normal text-[14px] leading-[20px] tracking-normal'>What began as a small idea has now impacted thousands of students, bridging the gap between learning and real-world experience. We are on a mission to build a community of 1 million Creator-Mentors to inspire and empower lakhs of students across the world.</p>
            </div>

            {/* logos */}
            <div className='col-span-6 sm:col-span-3 md:col-span-1'>
              <p className='mb-2 font-medium text-[16px] leading-[30px]'>Follow us on:</p>

              <div className='flex flex-wrap gap-2'>
                <a href="https://www.youtube.com/channel/UC9I-pJ1bJ08igDl8XzNHhrA " className=''><div className='py-[10px] px-[8px] bg-[#101010] rounded-md border border-[#353535]'><img src={assets.y_icon} alt="" className='h-5 w-5 ' /></div></a>
                <a href="https://www.facebook.com/profile.php?id=61573170590326"><div className='py-[10px] px-[8px] bg-[#101010] rounded-md border border-[#353535]'><img src={assets.face_i} alt="" className=' h-5 w-5' /></div></a>
                <a href="https://www.linkedin.com/company/expertisor-academy/?viewAsMember=true py-[10px] px-[8px] bg-[#101010] rounded-md border border-[#353535]"><div className='py-[10px] px-[8px] bg-[#101010] rounded-md border border-[#353535]'><img src={assets.link_i} alt="" className='h-5 w-5 ' /></div></a>
                <a href="https://www.instagram.com/expertisor_official?igsh=cmxwMG4xaW1ydTll "><div className='py-[10px] px-[8px] bg-[#101010] rounded-md border border-[#353535]'><img src={assets.insta_i} alt="" className=' h-5 w-5' /></div></a>

              </div>
            </div>

            {/* download */}

            <div className='flex  sm:justify-center col-span-6 sm:col-span-3 md:col-span-1'>
              <div className='flex flex-row flex-wrap sm:flex-col gap-3'>
                <a href="https://play.google.com/store/apps/details?id=triggerupacademy.com "><img src={assets.gplay_footer} alt="" /></a>
                <a href=""><img src={assets.refer_footer} alt="" /></a>
              </div>
            </div>

          </div>
          <hr className='border-[#353535]' />

          <div className='flex gap-2 flex-wrap mt-4'>
            <p className='order-3 sm:order-1 text-[#8A8A8A] font-inter font-normal text-[14px] leading-[26px]'>© {new Date().getFullYear()} Expertisor academy.  All Rights Reserved</p>
            <Link to={"/termsandservices"} className='order-1 text-[#8A8A8A] font-inter font-normal text-[14px] leading-[26px] text-center align-middle underline underline-offset-2 decoration-solid'>Terms and Conditions</Link>
            <Link to={"/privacypolicy"} className='order-2 sm:order-3 text-[#8A8A8A] font-inter font-normal text-[14px] leading-[26px] text-center align-middle underline underline-offset-2 decoration-solid'>Privacy Policy</Link>
            <Link to={"/RefundAndCertificationPolicy"} className='order-2 sm:order-3 text-[#8A8A8A] font-inter font-normal text-[14px] leading-[26px] text-center align-middle underline underline-offset-2 decoration-solid'>Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
