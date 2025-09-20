import React from 'react'
import FeedbackSwiper from './FeedbackSwiper'

const Testimonials = () => {
  return (
    <div className='block relative w-full mt-20 sm:px-38 px-5 pb-20 pt-20 bg-white'>
       <h1 className='block relative text-[40px] tracking-tight text-center font-bold text-primary-orange'>Happy Customers</h1>
        <FeedbackSwiper/>
    </div>
  )
}

export default Testimonials
