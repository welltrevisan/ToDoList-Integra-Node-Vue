import { Sequelize } from "sequelize";
import mysql2 from "mysql2";

const db = new Sequelize("todolist", "root", "123456", {
  host: "localhost",
  dialect: "mysql",
});

db.authenticate()
  .then(function () {
    console.log("Autenticado");
  })
  .catch(function (erro) {
    console.log("erro: " + erro);
  });

export default db;
