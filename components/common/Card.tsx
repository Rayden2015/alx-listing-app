import React from 'react';
import { CardProps } from '@/interfaces';

const Card: React.FC<CardProps> = ({
  title,
  description,
  image,
  price,
  rating,
  location,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="relative h-64 w-full">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
          {rating && (
            <div className="flex items-center">
              <span className="text-yellow-500">★</span>
              <span className="ml-1 text-sm text-gray-600">{rating}</span>
            </div>
          )}
        </div>
        {location && (
          <p className="text-sm text-gray-500 mb-2">{location}</p>
        )}
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {description}
        </p>
        {price && (
          <div className="flex items-center">
            <span className="text-lg font-bold text-gray-900">
              ${price}
            </span>
            <span className="text-sm text-gray-500 ml-1">/ night</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;

