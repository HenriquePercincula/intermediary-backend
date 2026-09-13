import express from "express";
import pkg from "body-parser";
import router from "./routes/router.js";
import sequelize from "./utils/database.js";
import associations from "./models/Associations.js";
import cors from "cors";

const app = express();
const { json, urlencoded } = pkg;

app.use(json());
app.use(urlencoded({ extended: true }));
app.use(cors());

(async () => {
  try {
    associations.associations();
    await sequelize.sync({ alter: true });
    app.listen(3000, () => {
      console.log("Servidor rodando na porta 3000");
    });
  } catch (error) {
    console.error("Erro ao sincronizar o banco de dados:", error);
  }
})();

app.use("/", router);
