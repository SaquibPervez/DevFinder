"use client";
import { useState } from "react";
import Navbar from "./components/Navbar";
import { IoSearchOutline } from "react-icons/io5";
import Biography from "./components/Biography";

export default function Home() {
  const [username, setUsername] = useState("");
  const [userdata, setUserdata] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const apiUrl = process.env.NEXT_PUBLIC_API;

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");
      const res = await fetch(`${apiUrl}/${username}`, {
        headers: {
          "X-GitHub-Api-Version": "2022-11-28",
          Accept: "application/vnd.github+json",
        },
      });
      const data = await res.json();

      if (res.ok) {
        setUserdata(data);
      } else {
        setUserdata(null);
        setError(data.message || "User not found");
      }
    } catch (error) {
      setError("Failed to fetch user data");
    } finally {
      setLoading(false);
      setUsername("");
    }
  };

  return (
    <section className="max-w-3xl mx-auto p-6">
      <Navbar />

      <form onSubmit={handleSubmit} className="max-w-3xl mx-auto py-4 sm:py-6">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <IoSearchOutline className="text-blue-600 text-xl" />
          </div>

          <input
            onChange={(e) => setUsername(e.target.value)}
            value={username}
            placeholder="Search GitHub username..."
            required
            className="block w-full p-2.5 sm:p-4 pl-9 sm:pl-10 text-xs sm:text-sm text-gray-900 
              border border-gray-300 rounded-lg bg-gray-50 
              focus:ring-blue-500 focus:border-blue-500 
              dark:bg-gray-800 dark:border-gray-600 
              dark:placeholder-gray-400 dark:text-white 
              dark:focus:ring-blue-500 dark:focus:border-blue-500
              transition-colors duration-300"
          />
          <button
            type="submit"
            className="text-white absolute right-1.5 bottom-1 sm:right-2.5 sm:bottom-2
              bg-gray-700 hover:bg-gray-500 cursor-pointer
              focus:ring-4 focus:outline-none focus:ring-blue-300 
              font-medium rounded-lg text-[11px] sm:text-sm px-3 py-1.5 sm:px-4 sm:py-2 
              dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800
              transition-colors duration-300"
          >
            {loading ? (
                <span className="visually-hidden">Searching...</span>
            ) : (
              "Search"
            )}
          </button>
        </div>
      </form>

      {error && (
        <p className="text-red-500 text-center mt-4 font-medium">{error}</p>
      )}

      {userdata && !error && (
        <div>
          <Biography data={userdata} />
        </div>
      )}
    </section>
  );
}
