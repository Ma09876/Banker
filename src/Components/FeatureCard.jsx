import React from 'react'

const FeatureCard = (props) => {
    const data = props.data;
    return (
        <div className='flex flex-col flex-1 justify-center items-center relative overflow-hidden '>
            <img src={data.image} alt="Icon" className='block h-22' />
            <h1 className='block text-2xl font-normal mt-5'>{data.title}</h1>
            <p className='block relative text-lg font-light tracking-tight text-center mt-3'>{data.content}</p>
        </div>
    )
}

export default FeatureCard
