import { useEffect, useState } from "react";
import axios from "axios";
import QRCode from "qrcode";

export default function PerceptionsList() {

    const [perceptions, setPerceptions] = useState([]);
    const [selectedPerception, setSelectedPerception] = useState(null);

    const token = localStorage.getItem("token");

    useEffect(() => {

        axios.get("http://10.23.10.5:5000/api/perceptions", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(res => setPerceptions(res.data))
            .catch(err => console.log(err));

    }, []);

    const totalJour = perceptions.reduce(
        (sum, p) => sum + Number(p.montant_total),
        0
    );


    // IMPRESSION TICKET
    const handlePrint = async (data) => {

        // génération QR code
        const qr = await QRCode.toDataURL(data.numero_recu);

        const ticket = `
        <html>
        <head>
        <style>

        @page{
            size:72mm auto;
            margin:0;
        }

        body{
            width:72mm;
            font-family: monospace;
            text-align:center;
            margin:0;
            padding:10px;
        }

        .logo{
            width:60px;
            margin:auto;
        }

        .separator{
            border-top:1px solid black;
            margin:8px 0;
        }

        .montant{
            font-size:22px;
            font-weight:bold;
        }

        .qr{
            width:110px;
            margin:auto;
        }

        </style>
        </head>

        <body>

        <!-- LOGO -->
        <img class="logo" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASwAAADUCAYAAABf8L4PAAA..." />

        <h3>e-TAXE FPS</h3>
        <div>Fonds de Promotion de la Santé</div>

        <div class="separator"></div>

        <div>Reçu : <b>${data.numero_recu}</b></div>
        <div>${new Date(data.date_paiement).toLocaleString()}</div>

        <div class="separator"></div>

        <div>${data.taxe}</div>

        <div>
        ${data.plaque} - ${data.proprietaire}
        </div>

        <div>Quantité : ${data.quantite}</div>

        <div class="separator"></div>

        <div class="montant">
        ${Number(data.montant_total).toLocaleString()} FC
        </div>

        <div class="separator"></div>

        <!-- QR CODE -->
        <img class="qr" src="${qr}" />

        <div>Scan pour vérifier</div>

        <div class="separator"></div>

        <div><b>MERCI POUR VOTRE PAIEMENT</b></div>

        </body>
        </html>
        `;

        const win = window.open("", "", "width=400,height=600");

        win.document.write(ticket);
        win.document.close();

        win.print();
    };


    return (

        <div className="space-y-4">

            <h2 className="text-xl font-bold">
                Perceptions du jour
            </h2>

            <div className="text-lg font-semibold text-green-600">
                Total encaissé : {totalJour.toLocaleString()} FC
            </div>


            {perceptions.map(p => (

                <div
                    key={p.id}
                    className="bg-white shadow rounded-xl p-4 space-y-2"
                >

                    <div className="font-bold text-lg">
                        {p.numero_recu}
                    </div>

                    <div className="text-gray-700">
                        {p.taxe}
                    </div>

                    <div>
                        {p.plaque} - {p.proprietaire}
                    </div>

                    <div>
                        Qté : {p.quantite}
                    </div>

                    <div className="text-green-600 font-bold">
                        {Number(p.montant_total).toLocaleString()} FC
                    </div>

                    <div className="text-sm text-gray-500">
                        Agent : {p.agent}
                    </div>

                    <div className="text-sm text-gray-500">
                        {new Date(p.date_paiement).toLocaleString()}
                    </div>


                    <div className="flex gap-2 pt-2">

                        <button
                            onClick={() => setSelectedPerception(p)}
                            className="flex-1 bg-blue-600 text-white py-2 rounded"
                        >
                            Voir
                        </button>

                        <button
                            onClick={() => handlePrint(p)}
                            className="flex-1 bg-green-600 text-white py-2 rounded"
                        >
                            Imprimer
                        </button>

                    </div>

                </div>

            ))}


            {selectedPerception && (

                <div className="bg-gray-100 p-4 rounded">

                    <h3 className="font-bold mb-2">
                        Détail Perception
                    </h3>

                    <p>Reçu : {selectedPerception.numero_recu}</p>

                    <p>Taxe : {selectedPerception.taxe}</p>

                    <p>
                        Redevable :
                        {selectedPerception.plaque}
                        {" - "}
                        {selectedPerception.proprietaire}
                    </p>

                    <p>Quantité : {selectedPerception.quantite}</p>

                    <p>
                        Montant :
                        {Number(selectedPerception.montant_total).toLocaleString()}
                        {" FC"}
                    </p>

                    <p>Agent : {selectedPerception.agent}</p>

                    <p>
                        Date :
                        {new Date(selectedPerception.date_paiement).toLocaleString()}
                    </p>

                </div>

            )}

        </div>

    )

}