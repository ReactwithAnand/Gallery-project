import { useContext } from 'react'
import { Heart, Lock, Trash2, Unlock } from 'lucide-react'
import { GalleryContext } from './Contexts.jsx'

const PhotoCard = ({ photo, onClick, onDelete }) => {
  const { favorites, toggleFavorite, togglePrivate } = useContext(GalleryContext);
  const isFavorite = favorites.includes(photo.id);

  return (
    <div
      className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 bg-white cursor-pointer"
      onClick={(e) => {
        if (e.target.closest('button')) return;
        onClick(photo);
      }}
    >
      <div className="aspect-[4/3] overflow-hidden bg-gray-200 relative">
        <img 
          src={photo.url} 
          alt={photo.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        {photo.isPrivate && (
          <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md p-1.5 rounded-full text-white shadow-lg">
             <Lock size={16} />
          </div>
        )}
      </div>
      
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      {/* Action Buttons - Top Right Stack */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
        <button 
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(photo.id);
          }}
          className={`p-2 rounded-full backdrop-blur-md transition-all duration-300 ${isFavorite ? 'bg-white/90 text-red-500 shadow-lg scale-110' : 'bg-black/20 text-white hover:bg-white/40 opacity-0 group-hover:opacity-100'}`}
          title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
        >
          <Heart size={20} className={isFavorite ? 'fill-current' : ''} />
        </button>
        <button 
          onClick={(e) => {
            e.stopPropagation();
            togglePrivate(photo.id);
          }}
          className={`p-2 rounded-full backdrop-blur-md transition-all duration-300 ${photo.isPrivate ? 'bg-white/90 text-indigo-600 shadow-lg scale-110' : 'bg-black/20 text-white hover:bg-white/40 opacity-0 group-hover:opacity-100'}`}
          title={photo.isPrivate ? "Make Public" : "Make Private"}
        >
          {photo.isPrivate ? <Lock size={20} /> : <Unlock size={20} />}
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onDelete(photo.id);
          }}
          className="p-2 relative z-50 rounded-full backdrop-blur-md transition-all duration-300 bg-black/50 text-white hover:bg-red-500 opacity-0 group-hover:opacity-100"
          title="Delete photo"
          aria-label={`Delete ${photo.title}`}
        >
          <Trash2 size={20} />
        </button>
      </div>

      {/* Content - Bottom */}
      <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
        <h3 className="text-xl font-bold text-white mb-1 drop-shadow-md">{photo.title}</h3>
        <p className="text-white/80 text-sm line-clamp-2">{photo.description}</p>
      </div>
    </div>
  );
};

export default PhotoCard
