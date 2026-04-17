const mysql = require('mysql2/promise');
const academico = require('../env/mysqlAcademico');

const pool = mysql.createPool(academico);

module.exports = pool;