export default function AuthButton({ children }) {
  return (
    <button
      type="submit"
      className="w-full rounded-full bg-blue-600 py-3 text-white text-sm font-medium hover:bg-blue-700 transition cursor-pointer"
    >
      {children}
    </button>
  );
}
