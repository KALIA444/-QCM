const express = require('express');
const cors = require('cors');
const app = express();
const crud = require("./crudService");
const callQuestionApi = require("./questionService");
require("./db");
app.use(cors());
const port = 3000;

app.use(express.json()); // pour recevoir du JSON

// Route d'exemple
app.get('/', (req, res) => {
  res.send('Hello depuis mon back Node !');
});

// GET - Renvoit les utilisateurs
app.get('/api/users', async (req, res) => {
  try {
    const users = await crud.readUsers();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Lancement du serveur
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

// PUT modifier score à l'utilisateur
app.put('/api/score/:id/:score', async (req, res) => {
  try {
    const userId = parseInt(req.params.id, 10);
    const score = parseInt(req.params.score, 10);

    const user = await crud.readUserById(userId);
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    const result = await crud.updateUser(userId, user.name, score);
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST créer un utilisateur 
app.post("/api/users", async (req, res) => {
  try {
    const { name, score } = req.body;
    const result = await crud.createUser(name, score);
    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE supprimer un utilisateur 
app.delete("/api/users/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const result = await crud.deleteUser(id);
    if (result.deleted === 0) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET un utilisateur par son ID
app.get("/api/users/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const user = await crud.readUserById(id);
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//Get questions from external API
app.get("/api/questions", async (req, res) => {
  try {
    const data = await callQuestionApi();
    // Return only the questions array, not the response_code
    res.json(data.results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});





