const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let livros = [
  {
    id: 1,
    titulo: "Dom Casmurro",
    autor: "Machado de Assis",
    disponivel: true
  },
  {
    id: 2,
    titulo: "1984",
    autor: "George Orwell",
    disponivel: true
  },
   {
    id: 3,
    titulo: "O Senhor dos Anéis",
    autor: "J.R.R. Tolkein",
    disponivel: true
  }
];

let proximoId = livros.length + 1;

app.get('/livros', (req, res) => {
  res.json(livros);
});

app.post('/livros', (req, res) => {
  const { titulo, autor } = req.body;

  if (!titulo || !titulo.trim()) {
    return res.status(400).json({ erro: 'O campo "titulo" é obrigatório.' });
  }

  if (!autor || !autor.trim()) {
    return res.status(400).json({ erro: 'O campo "autor" é obrigatório.' });
  }

  const novoLivro = {
    id: proximoId++,
    titulo,
    autor,
    disponivel: true
  };

  livros.push(novoLivro);

  res.status(201).json(novoLivro);
});

app.put('/livros/:id', (req, res) => {
  const id = Number(req.params.id);
  const livro = livros.find((l) => l.id === id);

  if (!livro) {
    return res.status(404).json({ erro: 'Livro não encontrado.' });
  }

  const { titulo, autor, disponivel } = req.body;

  if (titulo !== undefined) {
    if (!titulo.trim()) {
      return res.status(400).json({ erro: 'O campo "titulo" não pode ser vazio.' });
    }
    livro.titulo = titulo;
  }

  if (autor !== undefined) {
    if (!autor.trim()) {
      return res.status(400).json({ erro: 'O campo "autor" não pode ser vazio.' });
    }
    livro.autor = autor;
  }

  if (disponivel !== undefined) {
    if (typeof disponivel !== 'boolean') {
        return res.status(400).json({ erro: 'O campo "disponivel" deve ser true ou false.' });
    }
    livro.disponivel = disponivel;
  }

  res.json(livro);
});

app.delete('/livros/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = livros.findIndex((livro) => livro.id === id);

  if (index === -1) {
    return res.status(404).json({ erro: 'Livro não encontrado.' });
  }

  livros.splice(index, 1);

  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});