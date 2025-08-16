import pool from "../db.js";  // <-- default import


// Get all requests
export const getAllRequests = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM course_requests");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch requests" });
  }
};

// Create a new request
export const createRequest = async (req, res) => {
  try {
    const { employee_id, course_id } = req.body;
    const [result] = await pool.query(
      "INSERT INTO course_requests (employee_id, course_id, status) VALUES (?, ?, 'pending')",
      [employee_id, course_id]
    );
    res.status(201).json({ id: result.insertId, message: "Request created" });
  } catch (err) {
    res.status(500).json({ message: "Failed to create request" });
  }
};

// Update request status (admin)
export const updateRequestStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    await pool.query("UPDATE course_requests SET status=? WHERE id=?", [status, id]);
    res.json({ message: "Request updated" });
  } catch (err) {
    res.status(500).json({ message: "Failed to update request" });
  }
};
