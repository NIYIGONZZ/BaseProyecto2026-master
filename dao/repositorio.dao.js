const db = require('../services/mysql.service.repositorio');

const createThesis = async (req, res) => {
  try {
    const { title, tutor_id_tutor, authors } = req.body;

    if (!title || !tutor_id_tutor) {
      return res.status(400).json({ error: "Bad Request" });
    }

   
    const [rows] = await db.query(`
      SELECT COUNT(*) AS total
      FROM thesis t
      JOIN status_has_thesis sht ON t.id_thesis = sht.thesis_id_thesis
      JOIN status s ON sht.status_id_status = s.id_status
      WHERE t.tutor_id_tutor = ?
      AND s.description = 'ACTIVA'
    `, [tutor_id_tutor]);

    if (rows[0].total >= 3) {
      return res.status(400).json({
        error: "El tutor ya tiene 3 tesis activas"
      });
    }

    const [result] = await db.query(
      `INSERT INTO thesis (title, date, tutor_id_tutor)
       VALUES (?, NOW(), ?)`,
      [title, tutor_id_tutor]
    );

    const thesisId = result.insertId;

    await db.query(
      `INSERT INTO status_has_thesis 
       (status_id_status, thesis_id_thesis, thesis_tutor_id_tutor, date, comment)
       VALUES (1, ?, ?, NOW(), 'Inicial')`,
      [thesisId, tutor_id_tutor]
    );

    if (authors && authors.length > 0) {
      for (let authorId of authors) {
        await db.query(
          `INSERT INTO author_has_thesis (author_id_author, thesis_id_thesis)
           VALUES (?, ?)`,
          [authorId, thesisId]
        );
      }
    }

    res.status(201).json({
      id: thesisId,
      message: "Tesis creada correctamente"
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


const getEstatusThesis = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT s.description, sht.date, sht.comment
      FROM status_has_thesis sht
      JOIN status s ON sht.status_id_status = s.id_status
      WHERE sht.thesis_id_thesis = ?
      ORDER BY sht.date DESC
    `, [req.params.id]);

    res.json(rows);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { createThesis, getEstatusThesis };