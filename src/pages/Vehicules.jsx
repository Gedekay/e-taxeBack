import { useState } from "react";
import axios from "axios";

export default function Vehicules() {

    const [plaque, setPlaque] = useState("");
    const [proprietaire, setProprietaire] = useState("");
    const [categorie, setCategorie] = useState("TAXI");
    const [message, setMessage] = useState("");

    const token = localStorage.getItem("token");

    const handleSubmit = async () => {

        if (!plaque || !proprietaire) {
            alert("Remplir tous les champs");
            return;
        }

        try {

            const res = await axios.post(
                "http://10.23.10.5:5000/api/vehicules",
                {
                    plaque,
                    proprietaire,
                    categorie
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage("Véhicule enregistré");

            setPlaque("");
            setProprietaire("");

        }
        catch (error) {

            console.log(error);
            setMessage("Erreur enregistrement");

        }

    };

    return (

        <div className="space-y-4">

            <h2 className="text-xl font-bold">
                Nouveau véhicule
            </h2>


            <input
                type="text"
                placeholder="Plaque"
                value={plaque}
                onChange={(e) => setPlaque(e.target.value)}
                className="border p-3 w-full text-lg rounded"
            />


            <input
                type="text"
                placeholder="Propriétaire"
                value={proprietaire}
                onChange={(e) => setProprietaire(e.target.value)}
                className="border p-3 w-full text-lg rounded"
            />


            <select
                value={categorie}
                onChange={(e) => setCategorie(e.target.value)}
                className="border p-3 w-full text-lg rounded"
            >

                <option value="TAXI">Taxi</option>
                <option value="MOTO">Moto</option>
                <option value="BUS">Bus</option>

            </select>


            <button
                onClick={handleSubmit}
                className="w-full bg-blue-600 text-white py-4 text-lg rounded"
            >
                Enregistrer
            </button>


            {message && (

                <div className="text-green-600 font-bold text-center">

                    {message}

                </div>

            )}

        </div>

    )

}