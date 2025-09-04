import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='container 2xl:px-20 mx-auto px-4 py-4 mt-20 flex items-center justify-between gap-4 rounded-lg'>
        <img src={assets.logo} width={120} alt="" />
        <p className='flex-1 border-l border-gray-400 pl-4 text-sm text-gray-500 max-sm:hidden'>Copyright @2025 Job Portal | All Rights Reserved</p>
        <div className='flex gap-3'>
            <img src={assets.facebook_icon} width={38} alt="" />
            <img src={assets.twitter_icon} width={38} alt="" />
            <img src={assets.facebook_icon} width={38} alt="" />
        </div>
    </div>
  )
}

export default Footer