import pool from "../db.js";

export const Requests = {
  async getAll() {
    const [rows] = await pool.query("SELECT r.*, u.name AS employee_name, c.title AS course_title FROM requests r JOIN users u ON r.employee_id=u.id JOIN courses c ON r.course_id=c.id");
    return rows;
  },

  async create(employee_id, course_id) {
    const [result] = await pool.query(
      "INSERT INTO requests(employee_id, course_id, status) VALUES (?,?,?)",
      [employee_id, course_id, "pending"]
    );
    return result.insertId;
  },

  async updateStatus(id, status) {
    await pool.query("UPDATE requests SET status=? WHERE id=?", [status, id]);
  }
};
