const Fruit = require("../models/Fruit");
const fruits = require("../fruitList.json")

exports.getFruits = async (req, res) => {
  try {
    const { color, in_season, name } = req.query;

    let filter = {};

    if(color) filter.color = color.toLowerCase();
    if(in_season !== undefined) filter.in_season = in_season === "true";
    if(name) filter.name = { $regex: name, $options: "i" };

    const fruits = await Fruit.find(filter);
    res.json(fruits);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.seedData = async () => {
  const count = await Fruit.countDocuments();
  if(count === 0){
    await Fruit.insertMany(fruits);
    console.log("Seed data inserted");
  }
};
