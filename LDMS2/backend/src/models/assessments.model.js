import pool from "../db.js";

export const Assessments = {
  async getAll() {
    const [rows] = await pool.query("SELECT * FROM assessments");
    return rows;
  },

  async create({ course_id, title, total_marks }) {
    const [result] = await pool.query(
      "INSERT INTO assessments(course_id,title,total_marks) VALUES (?,?,?)",
      [course_id, title, total_marks]
    );
    return result.insertId;
  },

  async assignMark(assessment_id, employee_id, marks) {
    await pool.query(
      "INSERT INTO assessment_results(assessment_id,employee_id,marks) VALUES (?,?,?) ON DUPLICATE KEY UPDATE marks=?",
      [assessment_id, employee_id, marks, marks]
    );
  }
};
