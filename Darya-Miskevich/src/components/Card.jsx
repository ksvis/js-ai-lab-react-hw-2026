export const Card = ({ children, className = '' }) => {
  return (
    <div
      className={`w-full p-4 mb-3 bg-white border border-gray-300 rounded-xl hover:shadow-md  flex-col gap-2 ${className}`}
    >
      {children}
    </div>
  );
};
