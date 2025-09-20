import React from 'react';

const ServiceCard = (props) => {
  const data = props.data;
  return (
    <div className="flex flex-col flex-1 justify-start items-start relative overflow-hidden ">
      <img src={data.image} alt="Icon" className="block h-16 sm:h-20 md:h-22" />
      <h1 className="text-xl sm:text-2xl font-normal mt-5">{data.title}</h1>
      <p className="text-base sm:text-lg font-light tracking-tight text-left mt-3">{data.content}</p>
      <p className="text-base sm:text-lg text-primary-orange tracking-tight mt-3 cursor-pointer hover:underline">
        Learn More
      </p>
    </div>
  );
};

export default ServiceCard;
