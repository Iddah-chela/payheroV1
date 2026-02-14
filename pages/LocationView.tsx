import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Navigation, MapPin, User, Truck } from 'lucide-react';
import { getListingById } from '../services/storageService';

export const LocationView: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const listing = getListingById(id || '');

  if (!listing) return <div className="p-4">Listing not found</div>;

  // Fallback coords if missing
  const lat = listing.coordinates?.lat || -1.2921;
  const lng = listing.coordinates?.lng || 36.8219;

  return (
    <div className="flex flex-col h-screen bg-white overflow-hidden">
      {/* Header */}
      <div className="absolute top-0 left-0 w-full z-10 p-4 flex items-center gap-4 bg-gradient-to-b from-black/50 to-transparent text-white">
        <button 
          onClick={() => navigate(-1)} 
          className="p-2 bg-white/20 backdrop-blur-md rounded-full hover:bg-white/30"
        >
          <ArrowLeft size={20} />
        </button>
        <span className="font-bold text-lg drop-shadow-md">Farm Location</span>
      </div>

      {/* Map View (Iframe Embed) */}
      <div className="flex-1 bg-gray-200 relative overflow-hidden">
        <iframe
          width="100%"
          height="100%"
          frameBorder="0"
          scrolling="no"
          marginHeight={0}
          marginWidth={0}
          src={`https://maps.google.com/maps?q=${lat},${lng}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
          title="Listing Location"
          className="w-full h-full object-cover"
        />
        
        {/* Saturation/Supply Badge on Map */}
        <div className="absolute top-20 right-3 bg-white/90 backdrop-blur p-2 rounded-lg shadow-lg border border-gray-200 text-xs z-10">
          <div className="font-bold text-gray-800 text-xs">{listing.location}</div>
          <div className={`font-medium text-xs ${listing.saturationLevel === 'high' ? 'text-green-600' : 'text-orange-600'}`}>
            Supply: {listing.saturationLevel?.toUpperCase()}
          </div>
        </div>
      </div>

      {/* Bottom Sheet Details */}
      <div className="bg-white rounded-t-2xl shadow-[0_-5px_20px_rgba(0,0,0,0.1)] -mt-4 relative z-20 p-4 pb-24 max-h-[45vh] overflow-y-auto">
        <div className="w-10 h-1 bg-gray-300 rounded-full mx-auto mb-4"></div>
        
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-0.5">{listing.cropType} Farm</h2>
            <div className="flex items-center text-gray-500 text-xs">
              <MapPin size={12} className="mr-1" />
              {listing.location}, Kenya
            </div>
          </div>
          <div className="bg-green-50 text-mpesa px-2 py-1 rounded-full text-xs font-bold border border-green-100">
            Grade {listing.grade}
          </div>
        </div>

        <div className="flex items-center gap-3 mb-4 p-3 bg-gray-50 rounded-lg border border-gray-100">
          <div className="bg-gray-200 p-2 rounded-full">
            <User size={20} className="text-gray-600" />
          </div>
          <div>
            <div className="font-bold text-gray-800 text-sm">{listing.farmerName}</div>
            <div className="text-xs text-gray-500">Verified • {listing.quantityKg}kg Available</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button 
             onClick={() => window.open(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`, '_blank')}
             className="flex items-center justify-center gap-2 bg-gray-100 text-gray-900 font-semibold py-2.5 rounded-lg hover:bg-gray-200 transition-colors text-sm"
          >
            <Navigation size={16} />
            Directions
          </button>
          
          <button 
             onClick={() => navigate(`/checkout/${listing.id}`)}
             className="flex items-center justify-center gap-2 bg-mpesa text-white font-semibold py-2.5 rounded-lg shadow-md active:scale-95 transition-transform text-sm"
          >
            <Truck size={16} />
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};