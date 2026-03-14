import React, { useState, useReducer, useCallback, useMemo } from "react";
import useFetchPhotos from "./components/useFetchPhotos";
import { GridLoader } from "react-spinners";
import Image from "./components/images";

const initialState = {
  favourites: JSON.parse(localStorage.getItem("favourites")) || []
};

function reducer(state, action) {
  switch (action.type) {
    case "toggleFavourite":
      const id = action.id;
      const exists = state.favourites.includes(id);
      const updated = exists
        ? state.favourites.filter(fav => fav !== id)
        : [...state.favourites, id];
      localStorage.setItem("favourites", JSON.stringify(updated));
      return { ...state, favourites: updated };
    default:
      return state;
  }
}

function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const [photos, error, loading] = useFetchPhotos();
  const [author, setAuthor] = useState("");

  const handleChange = useCallback(e => setAuthor(e.target.value), []);

  const filteredPhotos = useMemo(() =>
    photos.filter(photo =>
      photo.author.toLowerCase().includes(author.toLowerCase())
    ),
    [photos, author]
  );

  if (error) {
    return (<p className="text-center text-red-500">{error}</p>)
  }

  return (
    <div className="m-5">
      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search by author..."
          value={author}
          onChange={handleChange}
          className="w-80 p-3 border border-gray-300 rounded-lg"
        />
      </div>

      {loading ? (
        <div className="flex justify-center content-center mt-50"><GridLoader margin={10}/></div>
      ) : filteredPhotos.length === 0 ? (
        <div className="flex justify-center h-60 font-semibold">No data found</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredPhotos.map(photo => (
            <Image
              key={photo.id}
              photo={photo}
              isFavourite={state.favourites.includes(photo.id)}
              dispatch={dispatch}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;