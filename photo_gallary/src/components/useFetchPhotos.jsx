import { useState, useEffect } from "react";
import axios from "axios";

const useFetchPhotos = () => {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("https://picsum.photos/v2/list?limit=30")
      .then(res => setPhotos(res.data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return [photos, error, loading];
};

export default useFetchPhotos;