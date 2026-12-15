import { useState } from 'react'
import { KeyRound } from 'lucide-react'

const PinPad = ({ onUnlock, error }) => {
  const [pin, setPin] = useState('');
  
  const handleInput = (e) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, 4);
    setPin(val);
    if (val.length === 4) {
      onUnlock(val);
      setTimeout(() => setPin(''), 500); // Clear input after brief delay
    }
  };

  return (
    <div className="flex flex-col items-center justify-center py-20 animate-in zoom-in-95 duration-300">
      <div className="bg-white p-8 rounded-3xl shadow-xl max-w-sm w-full text-center border border-gray-100">
        <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <KeyRound size={32} />
        </div>
        <h3 className="text-2xl font-bold text-gray-800 mb-2">Private Folder</h3>
        <p className="text-gray-500 mb-6">Enter your 4-digit PIN to access.</p>
        <input
          type="password"
          autoFocus
          value={pin}
          onChange={handleInput}
          className="w-full text-center text-3xl tracking-[1em] font-mono bg-gray-50 border border-gray-200 rounded-xl p-4 focus:ring-2 focus:ring-indigo-500 outline-none"
          placeholder="••••"
        />
        {error && <p className="text-red-500 mt-4 text-sm animate-pulse">Incorrect PIN. Try again. (Hint: 1234)</p>}
      </div>
    </div>
  );
};

export default PinPad
