// TeamCard.jsx
import React from 'react';

const TeamCard = (props) => {
  const data = props.data;

  return (
    <div className="relative w-44 sm:w-48 md:w-56 lg:w-60 box-border overflow-hidden group rounded-lg bg-transparent">
      <div className="relative w-full h-56 overflow-hidden rounded-t-lg">
        <img
          src={data.image}
          alt="Profile Picture"
          className="w-full h-full object-cover"
        />
        <div className="flex flex-col justify-center items-center gap-2 pt-2 h-full w-10 bg-primary-orange absolute top-0 -left-12 group-hover:left-0 duration-300 rounded-tr-lg rounded-br-lg">
          <i className="ri-facebook-fill text-[17px] cursor-pointer text-white"></i>
          <i className="ri-linkedin-fill text-[17px] cursor-pointer text-white"></i>
          <i className="ri-twitter-fill text-[17px] cursor-pointer text-white"></i>
          <i className="ri-instagram-fill text-[17px] cursor-pointer text-white"></i>
        </div>
      </div>

      <h1 className="text-lg sm:text-xl font-Poppins mt-4 ml-4 text-black">{data.name}</h1>
      <p className="text-xs sm:text-sm tracking-wide font-semibold text-black/25 ml-4 uppercase">
        {data.role}
      </p>
    </div>
  );
};

export default TeamCard;
