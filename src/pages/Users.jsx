import { useState, useEffect } from "react";
import axios from "axios";

export default function Users() {

    const [nom,setNom] = useState("");
    const [username,setUsername] = useState("");
    const [password,setPassword] = useState("");
    const [role,setRole] = useState("AGENT");
    const [centreId,setCentreId] = useState(1);

    const [users,setUsers] = useState([]);

    const [message,setMessage] = useState("");

    const token = localStorage.getItem("token");

    // charger liste utilisateurs
    const loadUsers = async () => {

        try{

            const res = await axios.get(
                "http://10.23.10.5:5000/api/users",
                {
                    headers:{
                        Authorization:`Bearer ${token}`
                    }
                }
            );

            setUsers(res.data);

        }
        catch(error){

            console.log(error);

        }

    };

    useEffect(()=>{

        loadUsers();

    },[]);

    // création utilisateur
    const handleSubmit = async () => {

        try{

            await axios.post(

                "http://10.23.10.5:5000/api/users",

                {
                    nom,
                    username,
                    password,
                    role,
                    centre_id: centreId
                },

                {
                    headers:{
                        Authorization:`Bearer ${token}`
                    }
                }

            );

            setMessage("Utilisateur créé avec succès");

            setNom("");
            setUsername("");
            setPassword("");

            loadUsers();

        }
        catch(error){

            console.log(error);

            setMessage("Erreur création utilisateur");

        }

    };

    return(

        <div className="space-y-6">

            {/* FORMULAIRE CREATION */}

            <div className="bg-white shadow p-4 rounded space-y-3">

                <h2 className="text-xl font-bold">
                    Création utilisateur
                </h2>

                <input
                    type="text"
                    placeholder="Nom"
                    value={nom}
                    onChange={e=>setNom(e.target.value)}
                    className="border p-2 w-full"
                />

                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={e=>setUsername(e.target.value)}
                    className="border p-2 w-full"
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={e=>setPassword(e.target.value)}
                    className="border p-2 w-full"
                />

                <select
                    value={role}
                    onChange={e=>setRole(e.target.value)}
                    className="border p-2 w-full"
                >

                    <option value="AGENT">Agent</option>
                    <option value="DIRECTEUR">Directeur</option>
                    <option value="ADMIN">Admin</option>

                </select>

                <button
                    onClick={handleSubmit}
                    className="bg-blue-600 text-white p-3 rounded w-full"
                >
                    Créer utilisateur
                </button>

                {message &&(

                    <div className="text-green-600">
                        {message}
                    </div>

                )}

            </div>


            {/* LISTE UTILISATEURS */}

            <div className="bg-white shadow p-4 rounded">

                <h2 className="text-xl font-bold mb-3">
                    Liste des utilisateurs
                </h2>

                <div className="space-y-2">

                    {users.map(u => (

                        <div
                            key={u.id}
                            className="border p-3 rounded flex justify-between items-center"
                        >

                            <div>

                                <div className="font-bold">
                                    {u.nom}
                                </div>

                                <div className="text-sm text-gray-600">
                                    {u.username}
                                </div>

                            </div>

                            <div className="text-sm">

                                {u.role}

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </div>

    );

}