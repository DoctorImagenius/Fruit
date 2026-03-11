const API_URL = "http://localhost:5000/api/fruit";

export const getFruits = async (query = "") => {

  try {

    const res = await fetch(`${API_URL}${query}`);
    const data = await res.json();
    return data;
  } catch (err) {

    return [];
  }

};