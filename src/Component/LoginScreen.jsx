import { useContext, useState } from 'react'
import { Image as ImageIcon, User } from 'lucide-react'
import { AuthContext } from './Contexts.jsx'
import Button from './Button.jsx'
import Input from './Input.jsx'

const LoginScreen = ({ onNavigate }) => {
  const { login } = useContext(AuthContext);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password.');
      return;
    }
    const success = login(username, password);
    if (success) {
      onNavigate('gallery');
    } else {
      setError('Login failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 p-4">
      <div className="max-w-md w-full bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/50">
        <div className="p-8">
          <div className="text-center mb-8">
            <div className="bg-indigo-600 text-white w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-200 rotate-3">
              <ImageIcon size={32} className="-rotate-3" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800">Lumina Gallery</h2>
            <p className="text-gray-500 mt-2">Sign in to discover beautifull images</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">Username</label>
              <Input 
                icon={User}
                placeholder="Enter any username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">Password</label>
              <Input 
                type="password"
                placeholder="Enter any password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            
            {error && <p className="text-red-500 text-sm text-center bg-red-50 p-2 rounded-lg">{error}</p>}
            
            <Button type="submit" className="w-full py-3 text-lg mt-4">
              Sign In
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen
