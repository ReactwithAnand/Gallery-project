import { useContext } from 'react'
import { ChevronLeft, Heart, Lock, Unlock, User } from 'lucide-react'
import { GalleryContext } from './Contexts.jsx'
import Button from './Button.jsx'

const PhotoDetailsView = ({ photo, onBack }) => {
  const { favorites, toggleFavorite, togglePrivate } = useContext(GalleryContext);
  
  if (!photo) return null;
  
  const isFavorite = favorites.includes(photo.id);

  return (
    <div className="animate-in slide-in-from-right-8 fade-in duration-300">
      <Button variant="ghost" onClick={onBack} className="mb-6 -ml-4">
        <ChevronLeft size={20} /> Back
      </Button>

      <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row border border-gray-100">
        {/* Image Section */}
        <div className="lg:w-2/3 relative bg-black flex items-center justify-center">
          <img 
            src={photo.url} 
            alt={photo.title} 
            className="w-full max-h-[70vh] object-contain"
          />
          <div className="absolute top-6 right-6 flex flex-col gap-3">
            <button 
              onClick={() => toggleFavorite(photo.id)}
              className={`h-12 w-12 flex items-center justify-center cursor-pointer rounded-full backdrop-blur-md transition-all duration-300 hover:scale-110 ${isFavorite ? 'bg-white text-red-500 shadow-xl' : 'bg-black/40 text-white hover:bg-white/20'}`}
              title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
            >
              <Heart size={24} className={isFavorite ? 'fill-current' : ''} />
            </button>
            <button 
              onClick={() => togglePrivate(photo.id)}
              className={`h-12 w-12 flex items-center justify-center cursor-pointer rounded-full backdrop-blur-md transition-all duration-300 hover:scale-110 ${photo.isPrivate ? 'bg-white text-indigo-600 shadow-xl' : 'bg-black/40 text-white hover:bg-white/20'}`}
              title={photo.isPrivate ? "Make Public" : "Make Private"}
            >
              {photo.isPrivate ? <Lock size={24} /> : <Unlock size={24} />}
            </button>
          </div>
        </div>

        {/* Details Section */}
        <div className="lg:w-1/3 p-8 flex flex-col">
          <div className="mb-auto">
            {photo.isPrivate && (
               <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-gray-100 text-gray-700 font-semibold rounded-full text-sm mb-4">
                 <Lock size={14} /> Private Folder
               </span>
            )}
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4 leading-tight">{photo.title}</h1>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">{photo.description}</p>
          </div>
          
          <div className="border-t border-gray-100 pt-6 mt-8">
             <div className="flex items-center gap-4">
               <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
                 <User size={24} />
               </div>
               <div>
                 <p className="text-sm text-gray-500 font-medium">Captured by</p>
                 <p className="text-gray-900 font-semibold">Anonymous Artist</p>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhotoDetailsView
