import { useEffect, useState } from "react";
import axios from "axios";

export default function Perception() {

    const [articles, setArticles] = useState([]);
    const [vehicules, setVehicules] = useState([]);

    const [selectedArticle, setSelectedArticle] = useState(null);
    const [vehiculeId, setVehiculeId] = useState("");
    const [quantite, setQuantite] = useState(1);
    const [total, setTotal] = useState(0);
    const [message, setMessage] = useState("");

    const token = localStorage.getItem("token");

    // charger taxes
    useEffect(() => {

        axios.get("http://10.23.10.5:5000/api/articles", {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(res => setArticles(res.data))
            .catch(err => console.log(err));

    }, []);

    // charger véhicules
    useEffect(() => {

        axios.get("http://10.23.10.5:5000/api/vehicules", {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(res => setVehicules(res.data))
            .catch(err => console.log(err));

    }, []);

    // calcul automatique
    useEffect(() => {

        if (selectedArticle) {
            setTotal(Number(selectedArticle.montant) * quantite);
        }

    }, [selectedArticle, quantite]);



    const handleSubmit = async () => {

        if (!selectedArticle || !vehiculeId) {
            alert("Sélectionnez taxe et véhicule");
            return;
        }

        try {

            const res = await axios.post(
                "http://10.23.10.5:5000/api/perceptions",
                {
                    code_article_budgetaire: selectedArticle.code_article_budgetaire,
                    redevable_type: "VEHICULE",
                    redevable_id: vehiculeId,
                    quantite
                },
                {
                    headers: { Authorization: `Bearer ${token}` }
                }
            );

            setMessage(`Reçu : ${res.data.numero_recu}`);

        } catch (err) {

            console.log(err);
            setMessage("Erreur perception");

        }

    };



    return (

        <div className="space-y-4">

            <h2 className="text-xl font-bold">
                Nouvelle Perception
            </h2>


            {/* TAXE */}

            <select
                className="border p-3 w-full text-lg rounded"
                onChange={(e) =>
                    setSelectedArticle(
                        articles.find(a =>
                            a.code_article_budgetaire === e.target.value
                        )
                    )
                }
            >

                <option>
                    Sélectionner taxe
                </option>

                {articles.map(article => (

                    <option
                        key={article.code_article_budgetaire}
                        value={article.code_article_budgetaire}
                    >

                        {article.designation}

                    </option>

                ))}

            </select>



            {/* VEHICULE */}

            <select
                className="border p-3 w-full text-lg rounded"
                value={vehiculeId}
                onChange={(e) => setVehiculeId(e.target.value)}
            >

                <option>
                    Sélectionner véhicule
                </option>

                {vehicules.map(v => (

                    <option key={v.id} value={v.id}>

                        {v.plaque} - {v.proprietaire}

                    </option>

                ))}

            </select>



            {/* QUANTITE */}

            <input
                type="number"
                min="1"
                className="border p-3 w-full text-lg rounded"
                value={quantite}
                onChange={(e) => setQuantite(Number(e.target.value))}
            />


            {/* TOTAL */}

            <div className="text-center text-2xl font-bold text-green-600">

                {total.toLocaleString()} FC

            </div>


            {/* BOUTON */}

            <button
                onClick={handleSubmit}
                className="w-full bg-green-600 text-white py-4 text-lg rounded"
            >
                Enregistrer
            </button>



            {message && (

                <div className="text-center text-blue-600 font-bold">

                    {message}

                </div>

            )}

        </div>

    );

}