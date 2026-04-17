const mysql = require('mysql2/promise');
const repositorio = require('../env/mysqlRepositorio');

const pool = mysql.createPool(repositorio);

module.exports = pool;