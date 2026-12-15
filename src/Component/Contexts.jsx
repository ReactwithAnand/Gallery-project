import { createContext } from 'react'

export const AuthContext = createContext(null)
export const GalleryContext = createContext(null)
export const MOCK_PHOTOS = [
  {
    id: 1,
    title: 'Alpine Stillness',
    description: 'A quiet morning above the clouds in the Italian Alps.',
    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85',
    isPrivate: false,
  },
  
  {
    id: 2,
    title: 'Forest Path',
    description: 'A winding trail through a deep green woodland.',
    url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=85',
    isPrivate: false,
  },
  {
    id: 3,
    title: 'Desert Dunes',
    description: 'Soft patterns of shadow and sunlight in the Sahara.',
    url: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1200&q=85',
    isPrivate: false,
  },
  {
    id: 4,
    title: 'Misty Lake',
    description: 'Still water and mountain silhouettes at first light.',
    url: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85',
    isPrivate: false,
  },
  {
    id: 5,
    title: 'Wildflower Season',
    description: 'A hillside meadow in full bloom beneath a clear sky.',
    url: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=85',
    isPrivate: false,
  },
  {
    id: 6,
    title: 'City After Dark',
    description: 'A glowing city skyline reflected in the harbor at night.',
    url: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=85',
    isPrivate: false,
  },
]
