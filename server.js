const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let libri = [
  { id: 1, titolo: "Il nome della rosa", autore: "Umberto Eco", anno: 1980, disponibile: true },
  { id: 2, titolo: "Se questo è un uomo", autore: "Primo Levi", anno: 1947, disponibile: false }
];
let nextId = 3;

function validaLibro(body, parziale = false) {
  const annoCorrente = new Date().getFullYear();

  if (!parziale || body.titolo !== undefined) {
    if (typeof body.titolo !== 'string' || body.titolo.trim() === '') {
      return "Il campo 'titolo' deve essere una stringa non vuota.";
    }
  }

  if (!parziale || body.autore !== undefined) {
    if (typeof body.autore !== 'string' || body.autore.trim() === '') {
      return "Il campo 'autore' deve essere una stringa non vuota.";
    }
  }

  if (!parziale || body.anno !== undefined) {
    if (typeof body.anno !== 'number' || !Number.isInteger(body.anno) || body.anno < 1000 || body.anno > annoCorrente) {
      return `Il campo 'anno' deve essere un numero intero compreso tra 1000 e ${annoCorrente}.`;
    }
  }

  if (body.disponibile !== undefined && typeof body.disponibile !== 'boolean') {
    return "Il campo 'disponibile' deve essere un valore booleano (true/false).";
  }

  return null;
}

app.get('/libri', (req, res) => {
  const { autore } = req.query;
  if (autore) {
    const filtrati = libri.filter(l =>
      l.autore.toLowerCase().includes(autore.toLowerCase())
    );
    return res.status(200).json(filtrati);
  }
  res.status(200).json(libri);
});

app.get('/libri/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const libro = libri.find(l => l.id === id);

  if (!libro) {
    return res.status(404).json({ errore: "Libro non trovato" });
  }
  res.status(200).json(libro);
});

app.post('/libri', (req, res) => {
  const errore = validaLibro(req.body, false);
  if (errore) {
    return res.status(400).json({ errore });
  }

  const nuovoLibro = {
    id: nextId++,
    titolo: req.body.titolo.trim(),
    autore: req.body.autore.trim(),
    anno: req.body.anno,
    disponibile: req.body.disponibile !== undefined ? req.body.disponibile : true
  };

  libri.push(nuovoLibro);
  res.status(201)
     .location(`/libri/${nuovoLibro.id}`)
     .json(nuovoLibro);
});

app.put('/libri/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = libri.findIndex(l => l.id === id);

  if (index === -1) {
    return res.status(404).json({ errore: "Libro non trovato" });
  }

  const errore = validaLibro(req.body, false);
  if (errore) {
    return res.status(400).json({ errore });
  }

  const libroAggiornato = {
    id: id,
    titolo: req.body.titolo.trim(),
    autore: req.body.autore.trim(),
    anno: req.body.anno,
    disponibile: req.body.disponibile !== undefined ? req.body.disponibile : true
  };

  libri[index] = libroAggiornato;
  res.status(200).json(libroAggiornato);
});

app.patch('/libri/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const libro = libri.find(l => l.id === id);

  if (!libro) {
    return res.status(404).json({ errore: "Libro non trovato" });
  }

  const errore = validaLibro(req.body, true);
  if (errore) {
    return res.status(400).json({ errore });
  }

  if (req.body.titolo !== undefined) libro.titolo = req.body.titolo.trim();
  if (req.body.autore !== undefined) libro.autore = req.body.autore.trim();
  if (req.body.anno !== undefined) libro.anno = req.body.anno;
  if (req.body.disponibile !== undefined) libro.disponibile = req.body.disponibile;

  res.status(200).json(libro);
});

app.delete('/libri/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = libri.findIndex(l => l.id === id);

  if (index === -1) {
    return res.status(404).json({ errore: "Libro non trovato" });
  }

  libri.splice(index, 1);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Server in ascolto su http://localhost:${PORT}`);
});