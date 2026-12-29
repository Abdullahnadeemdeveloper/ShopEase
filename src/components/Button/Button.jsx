function Button({ children, onClick ,text , disabled}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
    >
        {text}
      {children}
    </button>
  );
}

export default Button;
