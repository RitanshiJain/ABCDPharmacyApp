import { useState } from "react";
import { Medicine } from "../types/Medicine";
import { addMedicine } from "../api/medicineClient";
import { getErrorMessage } from "../api/apiHelper";

const AddMedicinePage = () => {

  const initialMedicineData : Medicine = {
    name: "",
    notes: "",
    expiryDate: "",
    quantity: 0,
    price: 0,
    brand: ""
  };
  const [form, setForm] = useState<Medicine>(initialMedicineData);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]:
        name === "quantity" || name === "price" ? Number(value) : value,
    });
  };

  const handleSubmit = async (e: React.ChangeEvent) => {
    e.preventDefault();
    try{
    await addMedicine(form);
    alert("Medicine added successfully!");
    }
    catch(error)    {
      debugger;
          let message = getErrorMessage(error);
          alert(message);
        }
        finally{
          setForm(initialMedicineData);
        }
  };

  return (
    <div>
      <h2>Add Medicine</h2>

      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
        />
        <br /><br />

        <label>Notes</label>
        <input
          name="notes"
          value={form.notes}
          onChange={handleChange}
        />
        <br /><br />
        <label>Expiry Date</label>
        <input
          type="date"
          name="expiryDate"
          value={form.expiryDate}
          onChange={handleChange}
        />
        <br /><br />
        <label>Quantity</label>
        <input
          type="number"
          name="quantity"
          value={form.quantity}
          onChange={handleChange}
        />
        <br /><br />

        <label>Price</label>
        <input
          type="number"
          name="price"
          value={form.price}
          onChange={handleChange}
        />
        <br /><br />

        <label>Brand</label>
        <input
          name="brand"
          value={form.brand}
          onChange={handleChange}
        />
        <br /><br />

        <button type="submit">Add Medicine</button>
      </form>
    </div>
  );
};

export default AddMedicinePage;