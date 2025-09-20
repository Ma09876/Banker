import React from 'react';

const GalleryImgCard = ({ data }) => {
  return (
    <div className="relative w-full max-w-[250px] aspect-square box-border overflow-hidden group cursor-pointer rounded-md shadow-md">
      <img src={data.image} alt="Gallery Image" className="w-full h-full object-cover block" />
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-md"></div>
      <i className="ri-search-line absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 text-white text-2xl transition-opacity duration-300"></i>
    </div>
  );
};

export default GalleryImgCard;
