import express from "express";

const router = express.Router();

router.get("/ping", (req, res) => {
  res.json({ pong: true });
});

router.get("/produtos", (req, res) => {
  res.json({ produtos: [] });
});

router.get("/produtos/:id", (req, res) => {
  const { id } = req.params;

  res.json({ id, name: 'Pizza', price: 52 });
});

router.get('/voos/:from/:to', (req, res) => {
  const { from, to } = req.params;

  res.json({
    flight: {
      from: from.toUpperCase(),
      to: to.toUpperCase(),
      price: 2000
    }
  });
});

router.get("/", (req, res) => {
  let name = "Gabriela e Lenisa";
  let age = 35;

  res.json({ name, age });
});

export default router;