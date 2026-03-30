const express = require("express");
const app = express();

app.use(express.json());

// "Banco de dados" em memória
let usuarios = [
  { id: 1, nome: "João", email: "joao@email.com", idade: 25 },
  { id: 2, nome: "Maria", email: "maria@email.com", idade: 30 },
  { id: 3, nome: "Pedro", email: "pedro@email.com", idade: 22 },
  { id: 4, nome: "Ana", email: "ana@email.com", idade: 28 },
  { id: 5, nome: "Lucas", email: "lucas@email.com", idade: 35 },
  { id: 6, nome: "Carla", email: "carla@email.com", idade: 27 },
  { id: 7, nome: "Rafael", email: "rafael@email.com", idade: 31 },
  { id: 8, nome: "Juliana", email: "juliana@email.com", idade: 24 },
  { id: 9, nome: "Bruno", email: "bruno@email.com", idade: 29 },
  { id: 10, nome: "Fernanda", email: "fernanda@email.com", idade: 33 },
];

// GET /usuarios
app.get("/usuarios", (req, res) => {
  res.json(usuarios);
});

// GET BY ID /usuarios/{id}
app.get("/usuarios/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const usuario = usuarios.find((u) => u.id === id);

  if (!usuario) {
    return res.status(404).json({ erro: "Usuário não encontrado" });
  }

  res.json(usuario);
});

// POST /usuarios
app.post("/usuarios", (req, res) => {
  const { nome } = req.body;

  if (!nome) {
    return res.status(400).json({ erro: "Nome é obrigatório" });
  }

  const novoUsuario = {
    id: usuarios.length ? usuarios[usuarios.length - 1].id + 1 : 1,
    nome,
  };

  usuarios.push(novoUsuario);
  res.status(201).json(novoUsuario);
});

// PUT /usuarios/:id
app.put("/usuarios/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { nome } = req.body;

  const usuario = usuarios.find((u) => u.id === id);

  if (!usuario) {
    return res.status(404).json({ erro: "Usuário não encontrado" });
  }

  if (!nome) {
    return res.status(400).json({ erro: "Nome é obrigatório" });
  }

  usuario.nome = nome;
  res.json(usuario);
});

// DELETE /usuarios/:id
app.delete("/usuarios/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const index = usuarios.findIndex((u) => u.id === id);

  if (index === -1) {
    return res.status(404).json({ erro: "Usuário não encontrado" });
  }

  usuarios.splice(index, 1);
  res.status(204).send();
});

// Inicializa o servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
