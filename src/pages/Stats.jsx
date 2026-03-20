import { useState, useEffect } from "react";
import axios from "axios";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function Stats() {

const [stats,setStats] = useState([]);
const [search,setSearch] = useState("");
const [dateDebut,setDateDebut] = useState("");
const [dateFin,setDateFin] = useState("");

const token = localStorage.getItem("token");

useEffect(()=>{

axios.get(
"http://10.23.10.5:5000/api/perceptions",
{
headers:{
Authorization:`Bearer ${token}`
}
}
)
.then(res=>{
setStats(res.data);
})
.catch(err=>console.log(err));

},[]);


//////////////////////////////
// FILTRE DATE + RECHERCHE
//////////////////////////////

const filtered = stats.filter(s=>{

const matchSearch =
(s.numero_recu || "").toLowerCase().includes(search.toLowerCase()) ||
(s.plaque || "").toLowerCase().includes(search.toLowerCase()) ||
(s.proprietaire || "").toLowerCase().includes(search.toLowerCase());

const datePaiement = new Date(s.date_paiement);

const matchDateDebut =
!dateDebut || datePaiement >= new Date(dateDebut);

const matchDateFin =
!dateFin || datePaiement <= new Date(dateFin + "T23:59:59");

return matchSearch && matchDateDebut && matchDateFin;

});


//////////////////////////////
// EXPORT EXCEL
//////////////////////////////

const exportExcel = () => {

const ws = XLSX.utils.json_to_sheet(filtered);
const wb = XLSX.utils.book_new();

XLSX.utils.book_append_sheet(wb,ws,"Perceptions");

XLSX.writeFile(wb,"perceptions.xlsx");

};


//////////////////////////////
// EXPORT PDF
//////////////////////////////

const exportPDF = () => {

const doc = new jsPDF();

doc.text("e-TAXE FPS",14,15);
doc.text("Fonds de Promotion de la Santé",14,22);
doc.text("Rapport des perceptions",14,30);

const tableColumn = [
"Reçu",
"Date",
"Taxe",
"Plaque",
"Propriétaire",
"Quantité",
"Montant",
"Agent"
];

const tableRows = [];

filtered.forEach(s => {

tableRows.push([
s.numero_recu,
new Date(s.date_paiement).toLocaleString(),
s.taxe,
s.plaque,
s.proprietaire,
s.quantite,
Number(s.montant_total).toLocaleString()+" FC",
s.agent
]);

});

autoTable(doc,{
startY:35,
head:[tableColumn],
body:tableRows
});

doc.save("perceptions.pdf");

};


//////////////////////////////
// TOTAL ENCAISSE
//////////////////////////////

const total = filtered.reduce(
(sum,s)=>sum + Number(s.montant_total || 0),
0
);


return(

<div className="space-y-4">

<h2 className="text-xl font-bold">
Statistiques perceptions
</h2>


{/* BARRE OUTILS */}

<div className="flex gap-2 flex-wrap">

<input
type="text"
placeholder="Recherche..."
value={search}
onChange={e=>setSearch(e.target.value)}
className="border p-2"
/>

<input
type="date"
value={dateDebut}
onChange={e=>setDateDebut(e.target.value)}
className="border p-2"
/>

<input
type="date"
value={dateFin}
onChange={e=>setDateFin(e.target.value)}
className="border p-2"
/>

<button
onClick={exportExcel}
className="bg-green-600 text-white px-3 py-2 rounded"
>
Excel
</button>

<button
onClick={exportPDF}
className="bg-red-600 text-white px-3 py-2 rounded"
>
PDF
</button>

</div>


{/* TOTAL */}

<div className="text-lg font-bold text-green-600">
Total encaissé : {Number(total).toLocaleString()} FC
</div>


{/* TABLEAU */}

<div className="overflow-x-auto">

<table className="w-full border">

<thead className="bg-gray-100">

<tr>

<th className="border p-2">Reçu</th>
<th className="border p-2">Date</th>
<th className="border p-2">Taxe</th>
<th className="border p-2">Plaque</th>
<th className="border p-2">Propriétaire</th>
<th className="border p-2">Qté</th>
<th className="border p-2">Montant</th>
<th className="border p-2">Agent</th>

</tr>

</thead>

<tbody>

{filtered.map(s => (

<tr key={s.id} className="text-center">

<td className="border p-2">
{s.numero_recu}
</td>

<td className="border p-2">
{new Date(s.date_paiement).toLocaleString()}
</td>

<td className="border p-2">
{s.taxe}
</td>

<td className="border p-2">
{s.plaque}
</td>

<td className="border p-2">
{s.proprietaire}
</td>

<td className="border p-2">
{s.quantite}
</td>

<td className="border p-2 text-green-600 font-bold">
{Number(s.montant_total).toLocaleString()} FC
</td>

<td className="border p-2">
{s.agent}
</td>

</tr>

))}

</tbody>

</table>

</div>

</div>

);

}