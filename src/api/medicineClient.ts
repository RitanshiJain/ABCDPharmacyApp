import axios from "axios";
import { Medicine } from "../types/Medicine";
import { Sale } from "../types/Sale";

const BASE_URL = "https://localhost:7063/api";

export const getMedicines = async() => {
  var baseurl = `${BASE_URL}/medicine/GetAll`;
  return await axios.get<Medicine[]>(baseurl);
}
 
export const addMedicine = async(data: Medicine) =>
{
  debugger;
  data.expiryDate= new Date(data.expiryDate).toISOString();
  var baseurl = `${BASE_URL}/Medicine/AddMedicine`;
  await axios.post(baseurl, data);
}

export const sellMedicine = async(data: Sale) =>
  {
    var baseurl = `${BASE_URL}/Sale/AddSale`;
    return  await axios.post(baseurl, data);
}