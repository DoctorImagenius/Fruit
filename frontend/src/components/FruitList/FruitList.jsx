import styles from "./FruitList.module.css";

export default function FruitList({ fruits }) {

  const getColorClass = (color) => {
    
    switch(color.toLowerCase()){
      case "red": return styles.red;
      case "yellow": return styles.yellow;
      case "green": return styles.green;
      case "orange": return styles.orange;
      case "blue": return styles.blue;
      case "purple": return styles.purple;
      case "brown": return styles.brown;
      default: return "";
    }
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Fruit List</h2>
      {
        fruits.length === 0 && (
          <div  className={`${styles.card} ${styles.noColor}`}>
          <h3>No fruits found</h3>
        </div>
        )
      }
      {fruits.map((fruit, index) => (
        <div key={index} className={`${styles.card} ${getColorClass(fruit.color)}`}>
          <h3>{fruit.name}</h3>
          <p>Color: {fruit.color}</p>
          <p>In Season: {fruit.in_season ? "Yes" : "No"}</p>
        </div>
      ))}
    </div>
  );
}