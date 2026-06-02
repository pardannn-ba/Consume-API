import { deleteData } from "../utils/api";
import { useState } from "react";
import Navbar from "../components/Navbar";

function Delete() {

    const [id, setId] = useState("");

    const handleChange = (e) => {
        setId(e.target.value);
    }

    const handleDelete = async (e) => {
        e.preventDefault();
        try {
            await deleteData(id);
            alert("Data berhasil dihapus");
            setId(""); // reset input
        } catch (error) {
            console.error("Error deleting data:", error);
            alert("Gagal menghapus data. Silakan coba lagi.");
        }
    }

    return (
        <>
            <Navbar />

            <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 px-4">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg w-full max-w-md">

                    <h1 className="text-2xl font-bold text-center text-gray-800 dark:text-white mb-6">
                        Delete Data
                    </h1>

                    <div className="flex flex-col gap-4">
                        <input
                            type="text"
                            value={id}
                            onChange={handleChange}
                            placeholder="Masukkan ID..."
                            className="px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        />

                        <button
                            onClick={handleDelete}
                            className="bg-red-500 hover:bg-red-600 text-white py-2 rounded-xl font-semibold transition duration-200"
                        >
                            Delete
                        </button>
                    </div>

                </div>
            </div>
        </>
    );
}

export default Delete;