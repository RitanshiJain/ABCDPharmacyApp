import { useState } from "react";
import { Sale } from "../types/Sale";
import { sellMedicine } from "../api/medicineClient";
import { getErrorMessage } from "../api/apiHelper";

const SellMedicinePage = () => {
  const initialState : Sale = {
    name: "",
    quantity: 0
  };
  const [data, setData] = useState(initialState);

  const handleSell = async (e: React.ChangeEvent) => {
    e.preventDefault();
    try{
    await sellMedicine(data);
    alert("Sale recorded successfully!");
    }
    catch(error)    {
      let message = getErrorMessage(error);
      alert(message);
    }
    finally{
      setData(initialState);
    }
  };

  return (
    <div>
      <h2>Sell Medicine</h2>

      <form onSubmit={handleSell}>
        <label>Name</label>
        <input
          type="text"
          placeholder="Medicine Name"
          value={data.name}
          onChange={(e) => setData({ ...data, name: e.target.value })}
        />
        <br /><br />

        <label>Quantity</label>
        <input
          type="number"
          placeholder="Quantity"
          value={data.quantity}
          onChange={(e) => setData({ ...data, quantity: Number(e.target.value) })}
        />

        <br /><br />

        <button type="submit">Sell</button>
      </form>
    </div>
  );
};

export default SellMedicinePage;