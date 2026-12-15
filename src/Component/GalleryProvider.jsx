import { useMemo, useState } from 'react'
import { GalleryContext, MOCK_PHOTOS } from './Contexts.jsx'

const GalleryProvider = ({ children }) => {
  const [photos, setPhotos] = useState(MOCK_PHOTOS);
  const [favorites, setFavorites] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleFavorite = (photoId) => {
    setFavorites(prev => 
      prev.includes(photoId) 
        ? prev.filter(id => id !== photoId)
        : [...prev, photoId]
    );
  };

  const togglePrivate = (photoId) => {
    setPhotos(prev => 
      prev.map(photo => 
        photo.id === photoId ? { ...photo, isPrivate: !photo.isPrivate } : photo
      )
    );
  };

  const addPhoto = (newPhoto) => {
    console.log('Adding new photo:', newPhoto, 'with ID:', Date.now().toString());
    setPhotos(prev => [{ ...newPhoto, id: Date.now().toString() }, ...prev]);
  };

  const deletePhoto = (photoId) => {
    setPhotos(prev => prev.filter(photo => photo.id !== photoId));
    setFavorites(prev => prev.filter(id => id !== photoId));
  };

  const searchFilteredPhotos = useMemo(() => {
    return photos.filter(photo => {
      return photo.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
             photo.description.toLowerCase().includes(searchQuery.toLowerCase());
    });
  }, [photos, searchQuery]);

  return (
    <GalleryContext.Provider value={{ 
      photos, 
      favorites, 
      toggleFavorite,
      togglePrivate,
      addPhoto,
      deletePhoto,
      searchFilteredPhotos,
      searchQuery,
      setSearchQuery
    }}>
      {children}
    </GalleryContext.Provider>
  );
};

export { GalleryProvider }
