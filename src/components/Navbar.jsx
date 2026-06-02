import { useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="bg-indigo-600 text-white px-6 py-4 shadow-md flex justify-end items-center">
      
      <div className="flex gap-4">
        <button
          onClick={() => navigate("/")}
          className="px-4 py-2 rounded-lg hover:bg-indigo-500 transition"
        >
          Home
        </button>

        <button
          onClick={() => navigate("/profile")}
          className="px-4 py-2 rounded-lg hover:bg-indigo-500 transition"
        >
          Profile
        </button>

        <button
          onClick={() => navigate("/contact")}
          className="px-4 py-2 rounded-lg hover:bg-indigo-500 transition"
        >
          Contact
        </button>
       
        <button
          onClick={() => navigate("/delete")}
          className="px-4 py-2 rounded-lg hover:bg-indigo-500 transition"
        >
          Delete
        </button>

      </div>

    </nav>
  );
}

export default Navbar;