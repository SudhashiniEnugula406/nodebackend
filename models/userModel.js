const pool = require("../db/db");

exports.getAllUsers = async () => {
  const result = await pool.query("SELECT * FROM users");
  return result.rows;
};

exports.addUser = async (name, tech) => {
  const result = await pool.query(
    "INSERT INTO users (name, tech) VALUES ($1, $2) RETURNING *",
    [name, tech]
  );
  return result.rows[0];
};

exports.updateUser = async (id, name, tech) => {
  const result = await pool.query(
    "UPDATE users SET name=$1, tech=$2 WHERE id=$3 RETURNING *",
    [name, tech, id]
  );
  return result.rows[0];
};

exports.deleteUser = async (id) => {
  const result = await pool.query(
    "DELETE FROM users WHERE id=$1 RETURNING *",
    [id]
  );
  return result.rows[0];
};
