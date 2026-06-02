import { useState } from "react";
import Navbar from "../components/Navbar";
import { updateData } from "../utils/api";

function Contact() {
  const [form, setForm] = useState({
    id: "",
    nama: "",
    email: "",
  });

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleUpdate = async (event) => {
    event.preventDefault();
    try {
      const response = await updateData(form.id, {
        nama: form.nama,
        email: form.email,
      });
      console.log(response);
      alert("Data berhasil diupdate");

      setForm({
        id: "",
        nama: "",
        email: "",
      });
    } catch (error) {
      alert("Data gagal diupdate");
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">
          
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Halaman Contact
          </h2>
          <p className="text-gray-500 mb-6">
            Belajar PUT / Update API
          </p>

          <form onSubmit={handleUpdate} className="flex flex-col gap-4">
            
            {/* ID */}
            <div className="flex flex-col">
              <label className="text-gray-700 mb-1">ID</label>
              <input
                type="text"
                name="id"
                value={form.id}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Masukkan ID"
              />
            </div>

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
              Update
            </button>

          </form>
        </div>
      </div>
    </>
  );
}

export default Contact;