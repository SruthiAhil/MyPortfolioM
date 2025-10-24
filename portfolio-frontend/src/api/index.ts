import axios from "axios";
import { Portfolio } from "../types";

const API_BASE_URL = "http://localhost:7000/api/portfolio";

export const getPortfolioById = async (userId: number): Promise<Portfolio> => {
  const res = await axios.get<Portfolio>(`${API_BASE_URL}/by-id/${userId}`);
  return res.data;
};
