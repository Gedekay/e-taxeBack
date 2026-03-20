import { useState } from "react";
import axios from "axios";

export default function Login({ setUser }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const login = async () => {
        try {
            const res = await axios.post(
                "http://10.23.10.5:5000/api/auth/login",
                { username, password }
            );

            localStorage.setItem("token", res.data.token);
            localStorage.setItem("user", JSON.stringify(res.data.user));
            setUser(res.data.user);

        } catch {
            alert("Identifiants incorrects");
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">

            <div className="bg-white w-96 rounded-2xl shadow-2xl p-10">

                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-slate-800">
                        eTaxe POS
                    </h1>
                    <p className="text-slate-500 text-sm mt-2">
                        Système de perception électronique
                    </p>
                </div>

                <div className="space-y-5">
                    <div>
                        <label className="block text-sm text-slate-600 mb-1">
                            Username
                        </label>
                        <input
                            className="w-full border border-slate-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                            placeholder="admin@fps.gouv.cd"
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-slate-600 mb-1">
                            Password
                        </label>
                        <input
                            type="password"
                            className="w-full border border-slate-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                            placeholder="••••••••"
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <button
                        onClick={login}
                        className="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-lg font-semibold transition duration-200"
                    >
                        Se connecter
                    </button>
                </div>

            </div>
        </div>
    );
}