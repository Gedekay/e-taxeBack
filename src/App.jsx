import { useState, useEffect } from "react";
import Login from "./pages/Login";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Perception from "./pages/Perception";
import Vehicules from "./pages/Vehicules";
import PerceptionsList from "./pages/PerceptionsList";
import Stats from "./pages/Stats";
import Users from "./pages/Users";

export default function App() {

    const [user, setUser] = useState(null);
    const [page, setPage] = useState("dashboard");

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (token) {
            setUser(token);
        }
    }, []);

    if (!user) {
        return <Login setUser={setUser} />;
    }

    let content;

    if (page === "dashboard") content = <Dashboard />;
    if (page === "perception") content = <Perception />;
    if (page === "vehicules") content = <Vehicules />;
    if (page === "perceptions-list") content = <PerceptionsList />;
    if(page === "stats") content = <Stats />;
    if(page === "users") content = <Users />;

    return (
        <Layout setPage={setPage} setUser={setUser}>
            {content}
        </Layout>
    );
}