import Navbar from '../components/Navbar'
import '../styles/App.css'
import { getData } from '../utils/api';
import { useEffect, useState } from 'react';

function Home() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const users = await getData();
      setUsers(users);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Halaman Home
        </h1>
        <h2 className="text-gray-600 mb-6">
          Belajar Get Data
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user) => (
            <div
              key={user.id}
              className="bg-white p-5 rounded-2xl shadow-sm hover:shadow-md transition"
            >
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                {user.name}
              </h2>
              <p className="text-gray-500 text-sm">ID: {user.id}</p>
              <p className="text-gray-600">{user.email}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default Home;