const Button = ({ children, onClick, variant = 'primary', className = '', type = 'button' }) => {
  const baseStyle = "px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg hover:shadow-indigo-500/30",
    secondary: "bg-white text-indigo-600 border border-indigo-200 hover:bg-indigo-50",
    danger: "bg-red-500 text-white hover:bg-red-600 shadow-lg hover:shadow-red-500/30",
    ghost: "bg-transparent text-gray-600 hover:text-indigo-600 hover:bg-gray-100"
  };

  return (
    <button 
      type={type}
      onClick={onClick} 
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button
