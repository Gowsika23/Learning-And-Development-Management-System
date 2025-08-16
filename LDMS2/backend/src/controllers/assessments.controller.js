import { Assessments } from "../models/assessments.model.js";

export const getAllAssessments = async (req, res) => {
  try {
    const assessments = await Assessments.getAll();
    res.json(assessments);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Failed to get assessments" });
  }
};

export const createAssessment = async (req, res) => {
  try {
    const { course_id, title, total_marks } = req.body;
    const id = await Assessments.create({ course_id, title, total_marks });
    res.status(201).json({ id, message: "Assessment created" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Failed to create assessment" });
  }
};

export const assignMarks = async (req, res) => {
  try {
    const { assessment_id, employee_id, marks } = req.body;
    await Assessments.assignMark(assessment_id, employee_id, marks);
    res.json({ message: "Marks assigned" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Failed to assign marks" });
  }
};
