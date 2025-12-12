// server.js
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json());

// ---------------- STOCKAGE EN MÉMOIRE ---------------- //
const users = [];

let films = [];
let currentFilmId = 1;

let seances = [];
let currentSeanceId = 1;

let reservations = [];
let currentReservationId = 1;

// Clé JWT
const SECRET = "SECRET123";

// Données de test (seed)
films.push(
  { id: currentFilmId++, title: "Dune: Deuxième Partie", description: "Épopée sci-fi spectaculaire", duration: 166, category: "Sci-Fi", poster: "https://via.placeholder.com/200x300?text=Dune+2" },
  { id: currentFilmId++, title: "Oppenheimer", description: "Drame historique intense", duration: 180, category: "Drame", poster: "https://via.placeholder.com/200x300?text=Oppenheimer" },
  { id: currentFilmId++, title: "Barbie", description: "Comédie fantaisiste et colorée", duration: 114, category: "Comédie", poster: "https://via.placeholder.com/200x300?text=Barbie" }
);

seances.push(
  { id: currentSeanceId++, filmId: 1, date: "2024-12-13", time: "14:00", room: "1", seatsTotal: 50, seatsTaken: 0 },
  { id: currentSeanceId++, filmId: 1, date: "2024-12-13", time: "18:00", room: "2", seatsTotal: 60, seatsTaken: 5 },
  { id: currentSeanceId++, filmId: 2, date: "2024-12-13", time: "20:00", room: "3", seatsTotal: 45, seatsTaken: 20 },
  { id: currentSeanceId++, filmId: 3, date: "2024-12-14", time: "16:00", room: "1", seatsTotal: 80, seatsTaken: 30 }
);

// ---------------- AUTH ---------------- //
app.post('/auth/register', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password)
    return res.status(400).json({ message: "Champs manquants" });

  const exist = users.find(u => u.username === username);
  if (exist) return res.status(400).json({ message: "Utilisateur existant" });

  const hashed = await bcrypt.hash(password, 10);
  users.push({ username, password: hashed });

  res.json({ message: "Utilisateur inscrit" });
});

app.post('/auth/login', async (req, res) => {
  const { username, password } = req.body;

  const user = users.find(u => u.username === username);
  if (!user) return res.status(404).json({ message: "Utilisateur non trouvé" });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(400).json({ message: "Mot de passe incorrect" });

  const token = jwt.sign({ username }, SECRET, { expiresIn: "1h" });
  res.json({ token });
});

// Middleware token
function auth(req, res, next) {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ message: "Token manquant" });

  try {
    const token = header.split(" ")[1];
    req.user = jwt.verify(token, SECRET);
    next();
  } catch {
    res.status(401).json({ message: "Token invalide" });
  }
}

// ---------------- FILMS ---------------- //
// GET all
app.get('/films', (req, res) => {
  res.json(films);
});

// GET by id
app.get('/films/:id', (req, res) => {
  const film = films.find(f => f.id === Number(req.params.id));
  if (!film) return res.status(404).json({ message: "Film non trouvé" });
  res.json(film);
});

// CREATE
app.post('/films', (req, res) => {
  const { title, description, duration, category, poster } = req.body;

  if (!title || !description || !duration || !category)
    return res.status(400).json({ message: "Champs manquants" });

  const film = {
    id: currentFilmId++,
    title,
    description,
    duration,
    category,
    poster: poster || ""
  };

  films.push(film);
  res.json(film);
});

// UPDATE
app.put('/films/:id', (req, res) => {
  const film = films.find(f => f.id === Number(req.params.id));
  if (!film) return res.status(404).json({ message: "Film non trouvé" });

  Object.assign(film, req.body);
  res.json(film);
});

// DELETE
app.delete('/films/:id', (req, res) => {
  films = films.filter(f => f.id !== Number(req.params.id));
  res.json({ message: "Film supprimé" });
});

// ---------------- SÉANCES ---------------- //

// GET all
app.get('/seances', (req, res) => {
  // Filtre optionnel : ?filmId=3
  const filmId = req.query.filmId;
  if (filmId) {
    return res.json(seances.filter(s => s.filmId === Number(filmId)));
  }
  res.json(seances);
});

// GET by id
app.get('/seances/:id', (req, res) => {
  const seance = seances.find(s => s.id === Number(req.params.id));
  if (!seance) return res.status(404).json({ message: "Séance non trouvée" });
  res.json(seance);
});

// CREATE
app.post('/seances', (req, res) => {
  const { filmId, date, time, room, seatsTotal } = req.body;

  if (!filmId || !date || !time || !room || !seatsTotal) {
    return res.status(400).json({ message: "Champs manquants" });
  }

  const filmExists = films.some(f => f.id === Number(filmId));
  if (!filmExists) {
    return res.status(404).json({ message: "Film associé introuvable" });
  }

  const seance = {
    id: currentSeanceId++,
    filmId: Number(filmId),
    date,
    time,
    room,
    seatsTotal: Number(seatsTotal),
    seatsTaken: 0
  };

  seances.push(seance);
  res.json(seance);
});

// UPDATE
app.put('/seances/:id', (req, res) => {
  const seance = seances.find(s => s.id === Number(req.params.id));
  if (!seance) return res.status(404).json({ message: "Séance non trouvée" });

  Object.assign(seance, req.body);
  res.json(seance);
});

// DELETE
app.delete('/seances/:id', (req, res) => {
  seances = seances.filter(s => s.id !== Number(req.params.id));
  res.json({ message: "Séance supprimée" });
});

// ---------------- RÉSERVATIONS ---------------- //

// GET all
app.get('/reservations', (req, res) => {
  const seanceId = req.query.seanceId;
  if (seanceId) {
    return res.json(reservations.filter(r => r.seanceId === Number(seanceId)));
  }
  res.json(reservations);
});

// GET by id
app.get('/reservations/:id', (req, res) => {
  const reservation = reservations.find(r => r.id === Number(req.params.id));
  if (!reservation) return res.status(404).json({ message: "Réservation non trouvée" });
  res.json(reservation);
});

// CREATE
app.post('/reservations', (req, res) => {
  const { seanceId, seats, name } = req.body;

  if (!seanceId || !seats) {
    return res.status(400).json({ message: "Champs manquants" });
  }

  const seance = seances.find(s => s.id === Number(seanceId));
  if (!seance) return res.status(404).json({ message: "Séance introuvable" });

  const available = (seance.seatsTotal || 0) - (seance.seatsTaken || 0);
  if (Number(seats) > available) {
    return res.status(400).json({ message: "Pas assez de places disponibles" });
  }

  const reservation = {
    id: currentReservationId++,
    seanceId: Number(seanceId),
    seats: Number(seats),
    name: name || '',
    createdAt: new Date().toISOString()
  };

  seance.seatsTaken = (seance.seatsTaken || 0) + Number(seats);

  reservations.push(reservation);
  res.json(reservation);
});

// DELETE
app.delete('/reservations/:id', (req, res) => {
  const reservation = reservations.find(r => r.id === Number(req.params.id));
  if (!reservation) return res.status(404).json({ message: "Réservation non trouvée" });

  const seance = seances.find(s => s.id === Number(reservation.seanceId));
  if (seance) {
    seance.seatsTaken = Math.max(0, (seance.seatsTaken || 0) - (reservation.seats || 0));
  }

  reservations = reservations.filter(r => r.id !== Number(req.params.id));
  res.json({ message: "Réservation supprimée" });
});

// ---------------- SERVEUR ---------------- //
const PORT = 3000;
app.listen(PORT, () => console.log("🔥 Server running on http://localhost:" + PORT));
