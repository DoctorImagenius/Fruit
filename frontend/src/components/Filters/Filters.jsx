import { useState, useEffect } from "react";
import styles from "./Filters.module.css";


export default function Filters({ onFilter, searchParams }) {

  const [color, setColor] = useState("");
  const [season, setSeason] = useState("");
  const [name, setName] = useState("");

  useEffect(() => {
    setColor(searchParams.get("color") || "");
    setSeason(searchParams.get("in_season") || "");
    setName(searchParams.get("name") || "");
  }, [searchParams]);

  const buildFilters = (newName, newColor, newSeason) => {
    const filters = {};
    if(newColor) filters.color = newColor;
    if(newSeason) filters.in_season = newSeason;
    if(newName) filters.name = newName;
    return filters;
  };

  const handleNameChange = (e) => {
    const value = e.target.value;
    setName(value);
    onFilter(buildFilters(value, color, season));
  };

  const handleColorChange = (e) => {
    const value = e.target.value;
    setColor(value);
    onFilter(buildFilters(name, value, season));
  };

  const handleSeasonChange = (e) => {
    const value = e.target.value;
    setSeason(value);
    onFilter(buildFilters(name, color, value));
  };

  return (
    <div className={styles.container}>
      <input
        placeholder="Search fruit"
        value={name}
        onChange={handleNameChange}
      />

      <select value={color} onChange={handleColorChange}>
        <option value="">All Colors</option>
        <option value="red">Red</option>
        <option value="yellow">Yellow</option>
        <option value="green">Green</option>
        <option value="orange">Orange</option>
        <option value="blue">Blue</option>
        <option value="purple">Purple</option>
        <option value="brown">Brown</option>
      </select>

      <select value={season} onChange={handleSeasonChange}>
        <option value="">All</option>
        <option value="true">In Season</option>
        <option value="false">Not In Season</option>
      </select>
    </div>
  );
}