const express = require('express');
const fs = require('fs');
const path = require('path')
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(express.static(path.join(__dirname, '../Front-End')));
app.use(bodyParser.json());

app.get('/', (req, res) => {
  res.status(200).sendFile(path.join(__dirname, '../Front-end/html/', 'index.html'))
})


// ================= LOGIN =================
app.post('/login', (req, res) => {
  const { email, senha } = req.body;//RECEBE A REQUISIÇÃO DO BODY

  const users = JSON.parse(fs.readFileSync('./users.json'));
  const user = users.find(u => u.email === email && u.senha === senha);//COMPARA AS INFORMAÇÕES COM O USUÁRIO CADASTRADO

  if (user) {

    res.status(200).json({ success: true, message: 'Login bem-sucedido!' });//EXIBE LOGIN BEM SUCEDIDO, CASO AS INFORMAÇÕES ESTEJAM CORRETAS
  } else {
    res.status(401).json({ success: false, message: 'Email ou senha incorretos' });
  }
});

// ================= CADASTRO =================
app.post('/cadastro', (req, res) => {
  const { nome, email, senha } = req.body;//RECEBE A REQUISIÇÃO COM AS INFORMAÇÕES NO BODY

  const users = JSON.parse(fs.readFileSync('./users.json'));
  const usersExists = users.find(u => u.email === email);//COMPARA E VÊ SE AS INFORMALÇÕES ADQUIRIDAS JÁ EXISTEM NO SISTEMA 

  if (usersExists) {
    return res.status(409).json({ success: false, message: 'E-mail já cadastrado!' }); //RETORNA QUE O USUÁRIO JÁ EXISTE

  } else if (nome === "" || email === "") {
    return res.status(400).json({ success: false, message: 'Usuário ou Email inválidos.' });

  } else if (senha === "") {
    return res.status(400).json({ success: false, message: 'Senha vazia ou inválida.' });
  }

  users.push({ nome, email, senha });//COLOCA AS INFORMAÇOES DENTRO DO JSON
  fs.writeFileSync('./users.json', JSON.stringify(users, null, 2));//REESCREVE O JSON COM O NOVO USER

  res.status(201).json({ success: true, message: 'Usuário cadastrado com sucesso!' });//USUÁRIO CADASTRADO!!
});

// ================= PRODUTOS =================
const produtos = JSON.parse(fs.readFileSync('./produtos.json'));//LÊ O JSON DE PRODUTOS

app.get('/produtos', (req, res) => { //LISTA OS PRODUTOS
  res.json(produtos);
});

app.get('/produtos/:id', (req, res) => {
  const produto = produtos.find(p => p.id == req.params.id); //PROCURA O PRODUTO COM BASE NO ID
  if (!produto) return res.status(404).json({ message: 'Produto não encontrado' });
  res.json(produto);
});


// Porta do servidor
app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});
