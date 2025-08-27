const express = require("express");
const app = express();

app.use(express.json());

// "Banco" em memória
let usuarios = [{ id: 10, nome: "Usuário Exemplo", email: "usuario@email.com" }];

// GET - Buscar usuário por ID
app.get("/usuario/:id", (req, res) => {
  const usuario = usuarios.find(u => u.id == req.params.id);
  usuario ? res.json(usuario) : res.status(404).json({ mensagem: "Não encontrado" });
});

// POST - Criar usuário
app.post("/usuario", (req, res) => {
  const novo = { id: Date.now(), ...req.body };
  usuarios.push(novo);
  res.status(201).json(novo);
});

// PUT - Atualizar usuário por ID
app.put("/usuario/:id", (req, res) => {
  const usuario = usuarios.find(u => u.id == req.params.id);
  if (!usuario) return res.status(404).json({ mensagem: "Não encontrado" });
  Object.assign(usuario, req.body);
  res.json(usuario);
});

// DELETE - Remover usuário por ID
app.delete("/usuario/:id", (req, res) => {
  usuarios = usuarios.filter(u => u.id != req.params.id);
  res.json({ mensagem: "Usuário removido" });
});

app.listen(3000, () => console.log("Rodando em http://localhost:3000"));
