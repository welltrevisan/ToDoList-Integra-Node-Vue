import express from "express";
import Tasks from "./models/tasks.js";
import bodyParser from "body-parser";
import cors from "cors";

const app = express();
app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.post("/cadastro", function (req, res) {
  console.log("📦 Requisição recebida em /cadastro:");
  console.log(req.body);

  Tasks.create({
    title: req.body.title,
    completed: req.body.completed,
  })
    .then(function () {
      res.send("Task cadastrado com sucesso");
    })
    .catch(function (erro) {
      res.send("Erro ao cadastrar Task: " + erro);
    });
});

app.get("/", function (req, res) {
  Tasks.findAll()
    .then(function (tasks) {
      res.send(tasks);
    })
    .catch(function (erro) {
      res.send("Erro ao buscar" + erro);
    });
});

app.listen(8081, function () {
  console.log("Servidor on");
});
