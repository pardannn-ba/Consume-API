import { useState } from "react";
import Navbar from "../components/Navbar";
import { createData } from "../utils/api";

function Profile() {
  const [form, setForm] = useState({
    nama: "",
    email: ""
  });

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const data = await createData(form);
      console.log(data);
      alert("Data berhasil di simpan");
    } catch (error) {
      alert(error);
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">
          
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Halaman Profile
          </h2>
          <p className="text-gray-500 mb-6">
            Belajar POST API
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            
            {/* Nama */}
            <div className="flex flex-col">
              <label className="text-gray-700 mb-1">Nama</label>
              <input
                type="text"
                name="nama"
                value={form.nama}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Masukkan nama"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col">
              <label className="text-gray-700 mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Masukkan email"
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="mt-4 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-500 transition"
            >
              Kirim
            </button>

          </form>
        </div>
      </div>
    </>
  );
}

export default Profile;