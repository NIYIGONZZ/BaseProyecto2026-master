const express = require("express");
const router = express.Router();
const repositorioDao = require("../dao/repositorio.dao")

router.get('/thesis/:id/status', repositorioDao.getEstatusThesis);
router.post('/', repositorioDao.createThesis);

module.exports = router;