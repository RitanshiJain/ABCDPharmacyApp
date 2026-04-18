import Layout from "./components/Layout";
import { Routes, Route } from "react-router-dom";
import MedicinePage from "./components/MedicinePage";
import AddMedicinePage from "./components/AddMedicinePage";
import SellMedicinePage from "./components/SellMedicinePage";

function App() {
  return (
     <Layout>
      <Routes>
        <Route path="/" element={<MedicinePage />} />
        <Route path="/add" element={<AddMedicinePage />} />
        <Route path="/sell" element={<SellMedicinePage />} />
      </Routes>
    </Layout>
  );
}

export default App;