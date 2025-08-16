import pool from "../db.js";

export const Courses = {
  async getAll() {
    const [rows] = await pool.query("SELECT * FROM courses");
    return rows;
  },

  async getById(id) {
    const [rows] = await pool.query("SELECT * FROM courses WHERE id=?", [id]);
    return rows[0];
  },

  async create({ title, description, video_links }) {
    const [result] = await pool.query(
      "INSERT INTO courses(title, description, video_links) VALUES (?,?,?)",
      [title, description, JSON.stringify(video_links)]
    );
    return result.insertId;
  },

  async update(id, { title, description, video_links }) {
    await pool.query(
      "UPDATE courses SET title=?, description=?, video_links=? WHERE id=?",
      [title, description, JSON.stringify(video_links), id]
    );
  },

  async delete(id) {
    await pool.query("DELETE FROM courses WHERE id=?", [id]);
  }
};
