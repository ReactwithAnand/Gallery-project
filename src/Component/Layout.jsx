import { useContext, useState } from 'react'
import { Heart, Image as ImageIcon, Lock, LogOut, Menu, X } from 'lucide-react'
import { AuthContext } from './Contexts.jsx'
import Button from './Button.jsx'

const Layout = ({ children, onNavigate, currentView }) => {
  const { user, logout } = useContext(AuthContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const NavLinks = () => (
    <>
      <button 
        onClick={() => { onNavigate('gallery'); setMobileMenuOpen(false); }}
        className={`font-medium px-4 py-2 rounded-lg transition-colors ${currentView === 'gallery' ? 'text-indigo-600 bg-indigo-50' : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'}`}
      >
        Gallery
      </button>
      <button 
        onClick={() => { onNavigate('favorites'); setMobileMenuOpen(false); }}
        className={`font-medium px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${currentView === 'favorites' ? 'text-indigo-600 bg-indigo-50' : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'}`}
      >
        <Heart size={18} /> Favorites
      </button>
      <button 
        onClick={() => { onNavigate('private'); setMobileMenuOpen(false); }}
        className={`font-medium px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${currentView === 'private' ? 'text-indigo-600 bg-indigo-50' : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'}`}
      >
        <Lock size={18} /> Private
      </button>
    </>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Logo */}
            <div 
              className="flex items-center gap-3 cursor-pointer group"
              onClick={() => onNavigate('gallery')}
            >
              <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white p-2 rounded-xl shadow-md group-hover:shadow-lg transition-all group-hover:-rotate-3">
                <ImageIcon size={24} />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
                Lumina
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-2">
              <NavLinks />
            </div>

            {/* User Profile Desktop */}
            <div className="hidden md:flex items-center gap-4 border-l pl-4 ml-4">
              <div className="flex items-center gap-3">
                <img src={user?.avatar} alt="Avatar" className="w-8 h-8 rounded-full bg-gray-100" />
                <span className="text-sm font-medium text-gray-700">{user?.name}</span>
              </div>
              <Button variant="ghost" onClick={logout} className="!p-2 text-gray-400 hover:text-red-500">
                <LogOut size={20} />
              </Button>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-500 hover:text-gray-700 focus:outline-none p-2"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white absolute w-full shadow-lg animate-in slide-in-from-top-2">
            <div className="px-4 pt-2 pb-6 space-y-1 flex flex-col">
              <div className="flex items-center gap-3 p-4 mb-2 bg-slate-50 rounded-xl">
                <img src={user?.avatar} alt="Avatar" className="w-10 h-10 rounded-full bg-gray-200" />
                <div>
                  <p className="text-xs text-gray-500">Logged in as</p>
                  <p className="font-semibold text-gray-800">{user?.name}</p>
                </div>
              </div>
              <NavLinks />
              <button 
                onClick={logout}
                className="mt-4 flex items-center justify-center gap-2 w-full text-red-500 bg-red-50 font-medium px-4 py-3 rounded-lg"
              >
                <LogOut size={18} /> Sign Out
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-[calc(100vh-64px)]">
        {children}
      </main>
    </div>
  );
};

export default Layout
