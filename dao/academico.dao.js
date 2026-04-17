const db = require('../services/mysql.service.academico');

const createTeacher = async (req, res) => {
  try {
    const { name, id_card, email, id_status } = req.body;

    if (!name || !id_card || !email || !id_status) {
      return res.status(400).json({ error: "Bad Request" });
    }

    const [result] = await db.query(
      'INSERT INTO profesor (name, card_id, email, id_status) VALUES (?, ?, ?, ?)',
      [nombre, cedula, correo, id_estado]
    );

    res.status(201).json({
      id: result.insertId,
      name,
      id_card,
      email,
      id_status
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { createTeacher };