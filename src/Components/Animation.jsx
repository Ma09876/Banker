import React, { useEffect, useRef } from 'react'
import gsap from 'gsap/all'
import { useGSAP } from '@gsap/react'
import Lottie from "lottie-react";

import AnimationData from '../assets/loadingAnim.json'

const Animation = () => {
    const screen = useRef()
    useGSAP(() => {
        gsap.fromTo(screen.current, {
            opacity: 1,
            display: 'flex'
        }, {
            opacity: 0,
            display: "none",
            duration: 1,
            delay: 3,
        })

    })

    return (
        <div ref={screen} className='flex justify-center items-center bg-white h-screen w-screen fixed top-0 left-0 z-100'>
            <Lottie animationData={AnimationData} className='h-15' loop={true} />
        </div>
    )
}

export default Animation
