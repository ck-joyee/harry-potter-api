const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const houses = [
  { id: 1, name: "Gryffindor", founder: "Godric Gryffindor", traits: ["Bravery", "Nerve", "Chivalry"], colours: ["Scarlet", "Gold"], animal: "Lion", ghost: "Nearly Headless Nick" },
  { id: 2, name: "Slytherin", founder: "Salazar Slytherin", traits: ["Ambition", "Cunning", "Resourcefulness"], colours: ["Green", "Silver"], animal: "Serpent", ghost: "The Bloody Baron" },
  { id: 3, name: "Ravenclaw", founder: "Rowena Ravenclaw", traits: ["Intelligence", "Wisdom", "Wit"], colours: ["Blue", "Bronze"], animal: "Eagle", ghost: "The Grey Lady" },
  { id: 4, name: "Hufflepuff", founder: "Helga Hufflepuff", traits: ["Loyalty", "Patience", "Hard work"], colours: ["Yellow", "Black"], animal: "Badger", ghost: "The Fat Friar" }
];

const spells = [
  { id: 1, name: "Expelliarmus", type: "Charm", effect: "Disarms opponent", difficulty: "Easy" },
  { id: 2, name: "Avada Kedavra", type: "Curse", effect: "Causes instant death", difficulty: "Unforgivable" },
  { id: 3, name: "Expecto Patronum", type: "Charm", effect: "Conjures a Patronus to repel Dementors", difficulty: "Advanced" },
  { id: 4, name: "Wingardium Leviosa", type: "Charm", effect: "Levitates objects", difficulty: "Easy" },
  { id: 5, name: "Alohomora", type: "Charm", effect: "Unlocks doors", difficulty: "Easy" },
  { id: 6, name: "Lumos", type: "Charm", effect: "Creates light from wand tip", difficulty: "Easy" },
  { id: 7, name: "Nox", type: "Charm", effect: "Extinguishes wand light", difficulty: "Easy" },
  { id: 8, name: "Accio", type: "Charm", effect: "Summons an object", difficulty: "Intermediate" },
  { id: 9, name: "Crucio", type: "Curse", effect: "Inflicts unbearable pain", difficulty: "Unforgivable" },
  { id: 10, name: "Imperio", type: "Curse", effect: "Controls another person", difficulty: "Unforgivable" }
];

const characters = [
  { id: 1, name: "Harry Potter", house: "Gryffindor", role: "Student", patronus: "Stag", wand: "Holly, 11 inches, phoenix feather" },
  { id: 2, name: "Hermione Granger", house: "Gryffindor", role: "Student", patronus: "Otter", wand: "Vine wood, dragon heartstring" },
  { id: 3, name: "Ron Weasley", house: "Gryffindor", role: "Student", patronus: "Jack Russell Terrier", wand: "Willow, unicorn hair" },
  { id: 4, name: "Draco Malfoy", house: "Slytherin", role: "Student", patronus: "Unknown", wand: "Hawthorn, unicorn hair" },
  { id: 5, name: "Luna Lovegood", house: "Ravenclaw", role: "Student", patronus: "Hare", wand: "Unknown" },
  { id: 6, name: "Cedric Diggory", house: "Hufflepuff", role: "Student", patronus: "Unknown", wand: "Ash, unicorn hair" },
  { id: 7, name: "Albus Dumbledore", house: "Gryffindor", role: "Headmaster", patronus: "Phoenix", wand: "Elder Wand" },
  { id: 8, name: "Severus Snape", house: "Slytherin", role: "Professor", patronus: "Doe", wand: "Unknown" }
];

const sortingQuestions = [
  "Would you rather be brave or clever?",
  "Do you value loyalty or ambition more?",
  "Would you face danger head-on or find a clever solution?",
  "Do you prefer working alone or in a team?"
];

// ROUTES
app.get('/', (req, res) => {
  res.json({
    message: "🧙 Welcome to the Harry Potter API!",
    version: "1.0.0",
    endpoints: {
      houses: "/api/houses",
      spells: "/api/spells",
      characters: "/api/characters",
      sorting: "/api/sort",
      random_spell: "/api/spells/random"
    }
  });
});

app.get('/api/houses', (req, res) => res.json(houses));
app.get('/api/houses/:id', (req, res) => {
  const house = houses.find(h => h.id === parseInt(req.params.id));
  if (!house) return res.status(404).json({ error: "House not found" });
  res.json(house);
});

app.get('/api/spells', (req, res) => {
  const { type, difficulty } = req.query;
  let filtered = spells;
  if (type) filtered = filtered.filter(s => s.type.toLowerCase() === type.toLowerCase());
  if (difficulty) filtered = filtered.filter(s => s.difficulty.toLowerCase() === difficulty.toLowerCase());
  res.json(filtered);
});

app.get('/api/spells/random', (req, res) => {
  const spell = spells[Math.floor(Math.random() * spells.length)];
  res.json(spell);
});

app.get('/api/characters', (req, res) => {
  const { house } = req.query;
  let filtered = characters;
  if (house) filtered = filtered.filter(c => c.house.toLowerCase() === house.toLowerCase());
  res.json(filtered);
});

app.get('/api/characters/:id', (req, res) => {
  const character = characters.find(c => c.id === parseInt(req.params.id));
  if (!character) return res.status(404).json({ error: "Character not found" });
  res.json(character);
});

app.post('/api/sort', (req, res) => {
  const houses = ["Gryffindor", "Slytherin", "Ravenclaw", "Hufflepuff"];
  const sorted = houses[Math.floor(Math.random() * houses.length)];
  const { name } = req.body;
  res.json({
    message: `🎩 The Sorting Hat has spoken!`,
    student: name || "Mystery Student",
    house: sorted,
    question: sortingQuestions[Math.floor(Math.random() * sortingQuestions.length)]
  });
});

app.listen(PORT, () => console.log(`🧙 Harry Potter API running on port ${PORT}`));