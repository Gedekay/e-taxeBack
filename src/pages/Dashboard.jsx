import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard({ setPage }) {
  const [stats, setStats] = useState({
    today: 0,
    week: 0,
    month: 0,
    total: 0,
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    axios
      .get("http://10.23.10.5:5000/api/perceptions/stats", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => setStats(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Dashboard</h2>

      {/* TOTAL DU JOUR */}

      <div className="bg-green-600 text-white p-6 rounded-xl text-center">
        <div className="text-lg">Total encaissé</div>

        <div className="text-3xl font-bold">
         {Number(stats.today || 0).toLocaleString()} FC
        </div>
      </div>

      {/* NOMBRE PERCEPTIONS */}

      <div className="bg-blue-600 text-white p-6 rounded-xl text-center">
        <div className="text-lg">Nombre de perceptions</div>

        <div className="text-3xl font-bold">{stats.nombre_perceptions}</div>
      </div>

      {/* BOUTON RAPIDE */}

      <button
        onClick={() => setPage("perception")}
        className="w-full bg-purple-600 text-white py-4 rounded-lg text-lg"
      >
        Nouvelle perception
      </button>
    </div>
  );
}
