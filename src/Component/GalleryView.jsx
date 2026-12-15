import { useContext, useEffect, useMemo, useRef, useState } from 'react'
import { Heart, Info, Lock, Plus, Search } from 'lucide-react'
import { GalleryContext } from './Contexts.jsx'
import Button from './Button.jsx'
import Input from './Input.jsx'
import PhotoCard from './PhotoCard.jsx'
import PinPad from './PinPad.jsx'

const GalleryView = ({ onNavigate, mode = 'public' }) => {
  const { searchFilteredPhotos, searchQuery, setSearchQuery, favorites, addPhoto, deletePhoto } = useContext(GalleryContext);
  const fileInputRef = useRef(null);
  const [isPinUnlocked, setIsPinUnlocked] = useState(false);
  const [pinError, setPinError] = useState(false);
  
  // Reset PIN state when changing views
  useEffect(() => {
    if (mode !== 'private') {
      setIsPinUnlocked(false);
      setPinError(false);
    }
  }, [mode]);

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      addPhoto({
        url,
        title: file.name.split('.')[0] || 'New Photo',
        description: 'Uploaded directly from device.',
        isPrivate: mode === 'private' // Make private automatically if uploaded from inside private folder
      });
    }
    // Reset input so the same file can be uploaded again if needed
    if (e.target) e.target.value = '';
  };
  
  const displayPhotos = useMemo(() => {
    if (mode === 'public') return searchFilteredPhotos.filter(p => !p.isPrivate);
    if (mode === 'favorites') return searchFilteredPhotos.filter(p => !p.isPrivate && favorites.includes(p.id));
    if (mode === 'private') return searchFilteredPhotos.filter(p => p.isPrivate);
    return searchFilteredPhotos;
  }, [searchFilteredPhotos, mode, favorites]);

  const getTitle = () => {
    if (mode === 'favorites') return <><Heart className="text-red-500 fill-current" /> My Favorites</>;
    if (mode === 'private') return <><Lock className="text-indigo-600" /> Private Folder</>;
    return "Public Gallery";
  };

  if (mode === 'private' && !isPinUnlocked) {
    return (
      <PinPad 
        onUnlock={(pin) => {
          if (pin === '1234') { // Hardcoded PIN for demonstration
            setIsPinUnlocked(true);
            setPinError(false);
          } else {
            setPinError(true);
          }
        }} 
        error={pinError} 
      />
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Hidden File Input */}
      <input 
        type="file" 
        accept="image/*" 
        className="hidden" 
        ref={fileInputRef} 
        onChange={handleFileUpload} 
      />

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white/60 backdrop-blur-lg p-4 rounded-2xl border border-white/50 shadow-sm">
        
        {/* Title */}
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2 px-2 shrink-0">
          {getTitle()}
        </h2>

        {/* Search & Actions */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="w-full md:w-64">
            <Input 
              icon={Search}
              placeholder="Search photos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button onClick={() => fileInputRef.current?.click()} className="whitespace-nowrap shrink-0">
            <Plus size={18} /> <span className="hidden sm:inline">Add Photo</span>
          </Button>
        </div>
      </div>

      {/* Grid */}
      {displayPhotos.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {displayPhotos.map(photo => (
            <PhotoCard
              key={photo.id}
              photo={photo}
              onClick={(p) => onNavigate('details', p)}
              onDelete={deletePhoto}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white/40 backdrop-blur-md rounded-3xl border border-white border-dashed">
          <Info className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-gray-800">No photos found</h3>
          <p className="text-gray-500 mt-2">Try adjusting your search query or add some new photos.</p>
        </div>
      )}
    </div>
  );
};

export default GalleryView
