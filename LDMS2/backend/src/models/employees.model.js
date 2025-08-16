import pool from "../db.js";

export const Employees = {
  async getAll() {
    const [rows] = await pool.query("SELECT id, name, email, role FROM users WHERE role='employee'");
    return rows;
  },

  async getById(id) {
    const [rows] = await pool.query("SELECT id, name, email, role FROM users WHERE id=? AND role='employee'", [id]);
    return rows[0];
  }
};
