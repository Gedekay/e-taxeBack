import { useState } from "react";

export default function Layout({ children, setPage, setUser }) {

  // récupérer utilisateur connecté
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
  };

  return (

    <div className="min-h-screen bg-gray-100 flex justify-center">

      <div
        className="
        w-full
        max-w-md
        md:max-w-3xl
        lg:max-w-6xl
        bg-white
        min-h-screen
        shadow-lg
        "
      >

        {/* HEADER */}

        <div className="bg-blue-600 text-white text-center py-4 text-xl font-bold">
          e-Taxe FPS
        </div>


        {/* MENU */}

        <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">

          {/* DASHBOARD */}

          <button
            onClick={() => setPage("dashboard")}
            className="w-full bg-blue-600 text-white py-4 rounded-lg text-lg"
          >
            Dashboard
          </button>


          {/* PERCEPTION */}

          <button
            onClick={() => setPage("perception")}
            className="w-full bg-green-600 text-white py-4 rounded-lg text-lg"
          >
            Nouvelle perception
          </button>


          {/* VEHICULES */}

          <button
            onClick={() => setPage("vehicules")}
            className="w-full bg-gray-700 text-white py-4 rounded-lg text-lg"
          >
            Véhicules
          </button>


          {/* PERCEPTIONS */}

          <button
            onClick={() => setPage("perceptions-list")}
            className="w-full bg-purple-600 text-white py-4 rounded-lg text-lg"
          >
            Perceptions du jour
          </button>


          {/* STATISTIQUES */}

          {(user?.role === "SUPERVISEUR" ||
            user?.role === "ADMIN" ||
            user?.role === "DIRECTEUR") && (

            <button
              onClick={() => setPage("stats")}
              className="w-full bg-orange-600 text-white py-4 rounded-lg text-lg"
            >
              Statistiques
            </button>

          )}


          {/* UTILISATEURS (ADMIN SEULEMENT) */}

          {(user?.role === "ADMIN" ||
            user?.role === "DIRECTEUR") && (

            <button
              onClick={() => setPage("users")}
              className="w-full bg-yellow-600 text-white py-4 rounded-lg text-lg"
            >
              Utilisateurs
            </button>

          )}


          {/* DECONNEXION */}

          <button
            onClick={handleLogout}
            className="w-full bg-red-600 text-white py-4 rounded-lg text-lg"
          >
            Déconnexion
          </button>

        </div>


        {/* CONTENU */}

        <div className="p-4">
          {children}
        </div>

      </div>

    </div>

  );

}