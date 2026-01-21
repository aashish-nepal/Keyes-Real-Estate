
import React from 'react';
import { Property } from '../types';

interface PropertyCardProps {
  property: Property;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  return (
    <div className="group bg-white overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500">
      <div className="relative overflow-hidden aspect-[4/3]">
        <img 
          src={property.image} 
          alt={property.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 flex flex-col space-y-2">
          <span className={`px-4 py-1 text-xs font-bold tracking-widest uppercase ${
            property.status === 'Sold' ? 'bg-slate-900 text-white' : 
            property.status === 'Under Contract' ? 'bg-amber-600 text-white' : 
            'bg-green-600 text-white'
          }`}>
            {property.status}
          </span>
          {property.achievement && (
            <span className="px-4 py-1 text-xs font-bold tracking-widest uppercase bg-white text-slate-900 shadow-md">
              {property.achievement}
            </span>
          )}
        </div>
      </div>
      
      <div className="p-8">
        <div className="text-amber-600 text-sm font-bold tracking-widest uppercase mb-2">
          {property.neighborhood}
        </div>
        <h3 className="text-2xl font-serif mb-4 group-hover:text-amber-600 transition-colors">
          {property.title}
        </h3>
        
        <div className="flex items-center justify-between border-y border-slate-100 py-4 mb-6">
          <div className="text-center px-2">
            <span className="block font-bold text-slate-900">{property.beds}</span>
            <span className="text-[10px] text-slate-500 uppercase tracking-tighter">Beds</span>
          </div>
          <div className="w-px h-6 bg-slate-100"></div>
          <div className="text-center px-2">
            <span className="block font-bold text-slate-900">{property.baths}</span>
            <span className="text-[10px] text-slate-500 uppercase tracking-tighter">Baths</span>
          </div>
          <div className="w-px h-6 bg-slate-100"></div>
          <div className="text-center px-2">
            <span className="block font-bold text-slate-900">{property.sqft.toLocaleString()}</span>
            <span className="text-[10px] text-slate-500 uppercase tracking-tighter">Sq Ft</span>
          </div>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-xl font-bold text-slate-900">{property.price}</span>
          <button className="text-sm font-bold tracking-widest border-b-2 border-transparent hover:border-amber-600 transition-all uppercase">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};
