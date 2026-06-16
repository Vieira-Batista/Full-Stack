// Importação do modulo 'express'
import express from "express";
import dotenv from "dotenv";
//configurando as configurações do dotenv
dotenv.config()
// Inicializando a aplicação com o express - construir a aplicação
const aplication = express();
//Porta que o servidor irá ouvir para os serviços
const port = process.env.PORTA;

const produtos = [
  //primeiro produto
  {
    "id":1,
    "nome":"Pipoca",
    "preco": 4.00    
  },
  //segundo produto
  {
    "id":2,
    "nome":"Coxinha",
    "preco": 5.00    
  }
] 

// Criando porta para requissição e resposta - Aplicação retornando como resposta o Hello World!

aplication.get("/", (requisicao, resposta) => {
  try {
    resposta.status(200).json(produtos)
  } catch (error) {
    resposta.status(500).json({mensagem: "Erro ao listar os produtos"})
  };
});
aplication.get("/teste", (requisicao, resposta) => {
  resposta.send("Você está Testando");
});
aplication.listen(port, () => {
  console.log(`Servidor em execução em http:localhost:${port}`);
});
