import React from "react";
import { Heart } from "lucide-react";

const image = ({ photo, isFavourite, dispatch }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition">
      <div className="relative h-64 overflow-hidden bg-gray-200">
        <img
          src={photo.download_url}
          alt={photo.author}
          className="w-full h-full object-cover transition-transform hover:scale-110"
        />
        <button
          onClick={() => dispatch({ type: "toggleFavourite", id: photo.id })}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur shadow hover:bg-red-50 transition"
        >
          <Heart
            size={18}
            className={isFavourite ? "fill-red-500 text-red-500" : "text-gray-400 hover:fill-red-500"}
          />
        </button>
      </div>
      <div className="p-4">
        <p className="text-xs text-gray-400 uppercase tracking-wider">Artist</p>
        <h3 className="text-gray-800 font-semibold truncate">{photo.author}</h3>
      </div>
    </div>
  );
};

export default image;