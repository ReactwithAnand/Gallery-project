import { useContext, useState } from 'react'
import { AuthContext } from '../Component/Contexts.jsx'
import { GalleryProvider } from '../Component/GalleryProvider.jsx'
import GalleryView from '../Component/GalleryView.jsx'
import Layout from '../Component/Layout.jsx'
import LoginScreen from '../Component/LoginScreen.jsx'
import PhotoDetailsView from '../Component/PhotoDetailsView.jsx'

const MainApp = () => {
  const { user } = useContext(AuthContext);
  const [currentView, setCurrentView] = useState('gallery'); // 'gallery', 'favorites', 'private', 'details'
  const [listMode, setListMode] = useState('gallery'); // To remember which list to go back to
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  // Simple Router Logic
  const handleNavigate = (view, data = null) => {
    if (view === 'details' && data) {
      setSelectedPhoto(data);
    }
    if (['gallery', 'favorites', 'private'].includes(view)) {
      setListMode(view);
    }
    setCurrentView(view);
    // Scroll to top on navigation
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!user) {
    return <LoginScreen onNavigate={handleNavigate} />;
  }

  return (
    <GalleryProvider>
      <Layout onNavigate={handleNavigate} currentView={currentView}>
        {currentView === 'gallery' && <GalleryView onNavigate={handleNavigate} mode="public" />}
        {currentView === 'favorites' && <GalleryView onNavigate={handleNavigate} mode="favorites" />}
        {currentView === 'private' && <GalleryView onNavigate={handleNavigate} mode="private" />}
        {currentView === 'details' && (
          <PhotoDetailsView 
            photo={selectedPhoto} 
            onBack={() => handleNavigate(listMode)} 
          />
        )}
      </Layout>
    </GalleryProvider>
  );
};

export default MainApp
