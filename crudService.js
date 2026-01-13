const db = require('./db');

exports.createUser = (name, score ) => {
  return new Promise((resolve, reject) => {
    db.run(
      `INSERT INTO users (name, score) VALUES (?, ?)`,
      [name, score],
      function (err) {
        if (err) reject(err);
        else resolve({ id: this.lastID, name:name, score:score });
      }
    );
  });
};

exports.readUsers = () => {
  return new Promise((resolve, reject) => {
    db.all(
      `Select * from users`,
      [],
      function (err, rows) {
        if (err) reject(err);
        else resolve(rows);
      }
    );
  });
};

exports.readUserById = (id) => {
  return new Promise((resolve, reject) => {
    db.get(
      `SELECT * FROM users WHERE id = ?`,
      [id],
      function (err, row) {
        if (err) reject(err);
        else resolve(row);
      }
    );
  });
};

exports.updateUser = (id, name, score) => {
  return new Promise((resolve, reject) => {
    db.run(
      `UPDATE users SET name = ?, score = ? WHERE id = ?`,
      [name, score, id],
      function (err) {
        if (err) reject(err);
        else resolve({ id: id, name: name, score: score, changes: this.changes });
      }
    );
  });
};

exports.deleteUser = (id) => {
  return new Promise((resolve, reject) => {
    db.run(
      `DELETE FROM users WHERE id = ?`,
      [id],
      function (err) {
        if (err) reject(err);
        else resolve({ id: id, deleted: this.changes });
      }
    );
  });
};