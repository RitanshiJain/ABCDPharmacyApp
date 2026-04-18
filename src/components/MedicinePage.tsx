import { useEffect, useState } from "react";
import { Medicine } from "../types/Medicine";
import { getMedicines } from "../api/medicineClient";

const MedicinePage = () => {
  const [data, setData] = useState<Medicine[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const res = await getMedicines();
    setData(res.data);
  };

  const getRowColor = (m: Medicine) => {
    const expiry = new Date(m.expiryDate);
    const today = new Date();
    const diffDays = (expiry.getTime() - today.getTime()) / (1000 * 3600 * 24);

    if (diffDays < 30) return "#fecaca"; // red
    if (m.quantity < 10) return "#fef08a"; // yellow
    return "white";
  };

  const filtered = data.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Medicine List</h2>

      <input
        placeholder="Search medicine"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: 8, marginBottom: 15 }}
      />

      <table border={1} cellPadding={10} style={{ width: "100%" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Expiry</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Brand</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map(m => (
            <tr key={m.name} style={{ background: getRowColor(m) }}>
              <td>{m.name}</td>
              <td>{m.expiryDate}</td>
              <td>{m.quantity}</td>
              <td>{m.price}</td>
              <td>{m.brand}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MedicinePage;