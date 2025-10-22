import { useState, useEffect } from 'react';

const useMediaQuery = (queryString: string, defaultValue = false) => {
  const [matches, setMatches] = useState(defaultValue);

  useEffect(() => {
    const media = globalThis.matchMedia(queryString);
    console.log('Media', media);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }

    const listener = () => setMatches(media.matches);
    media.addEventListener('change', listener);

    return () => media.removeEventListener('change', listener);
  }, [queryString, matches]);

  return matches;
};

export default useMediaQuery;
