const express = require("express");
const router = express.Router();
const academicoDao = require("../dao/academico.dao")

router.post('/teacher', academicoDao.createTeacher);

module.exports = router;