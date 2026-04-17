const express = require("express");

const academicoRoutes = require("./routes/academico.routes");
const repositorioRoutes = require("./routes/repositorio.routes");

const PORT = 5000;
const api = express();

api.use(express.json());
api.use(express.static("public"));

api.use("/api/academico", academicoRoutes);
api.use("/api/repositorio", repositorioRoutes);

api.listen(PORT, () => {
    console.log("Server running in http://localhost:5000");
});