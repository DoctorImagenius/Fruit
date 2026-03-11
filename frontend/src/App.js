import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getFruits } from "./services/api";
import FruitList from "./components/FruitList/FruitList";
import Filters from "./components/Filters/Filters";
import styles from "./App.module.css";

function App() {
  const [fruits, setFruits] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();

  const fetchFruits = async (filters = null) => {
    if(filters) setSearchParams(filters);

    const query = filters ? new URLSearchParams(filters).toString() : searchParams.toString();
    const data = await getFruits(query ? `?${query}` : "");
    setFruits(data);
  };

  useEffect(() => {
    fetchFruits();
    // eslint-disable-next-line
  }, []);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Fruit App</h1>
      <div className={styles.filtersWrapper}>
        <Filters onFilter={fetchFruits} searchParams={searchParams} />
      </div>
      <FruitList fruits={fruits} />
    </div>
  );
}

export default App;