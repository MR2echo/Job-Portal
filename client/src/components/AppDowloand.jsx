import React from 'react'
import { assets } from '../assets/assets'

const AppDowloand = () => {
  return (
    <div className='container px-4 2xl:px-20 mx-auto my-20'>
        <div className='relative bg-gradient-to-r from-violet-50 to-purple-50 p-12 sm:p-24 lg:p-32 rounded'>
            <div>
                <h2 className='text-2xl sm:text-4xl font-bold mb-8 max-w-md'>Download Our App For Better Experience</h2>
                <div className='flex gap-4 mb-8'>
                    <a href="#" className='inline-block'><img className='h-10' src={assets.play_store} alt="" /></a>
                    <a href="#" className='inline-block'><img className='h-10' src={assets.app_store} alt="" /></a>
                </div>
            </div>
            <img className='absolute object-cover right-0 top-0 w-80 h-full mr-32 max-lg:hidden' src={assets.app_main_img} alt="" />
        </div>
    </div>
  )
}

export default AppDowloand