import { useState, useEffect } from 'react';
import api from '../api/client.js';

// FEAT-01
// TODO: Implement this custom hook.
// It should:
// 1. Accept a `destinationId` parameter
// 2. Fetch hotels from GET /api/hotels?destinationId=<id> using axios
// 3. Return { hotels, loading, error }
// 4. Re-fetch whenever destinationId changes
// Use useState and useEffect. Handle loading and error states.
export function useHotels(destinationId, filters) {
  const [hotels, setHotels]= useState([]);
  const [loading, setLoading]= useState(true);
  const [error, setError]= useState(null);

  let url = `/api/hotels?destinationId=${destinationId}`;
  if(filters.minPrice)  url=url.concat(`&minPrice=${filters.minPrice}`);
  if(filters.maxPrice)  url=url.concat(`&maxPrice=${filters.maxPrice}`);
  if(filters.stars)  url=url.concat(`&stars=${filters.stars}`);

  useEffect(()=>{
    let active=true;
    setLoading(true);
    setError(null);
    api
    .get(url)
    .then((res)=>{if(active)  setHotels(res.data);})
    .catch(()=>{if(active) setError('Cant load hotels');})
    .finally(()=>{if(active) setLoading(false);});
  },[destinationId, filters]);
  
  // Remove this placeholder return once the hook is implemented.
  return { hotels, loading, error};
}
