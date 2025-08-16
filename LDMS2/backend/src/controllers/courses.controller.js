import { Courses } from "../models/courses.model.js";

export const getAllCourses = async (req, res) => {
  try {
    const courses = await Courses.getAll();
    res.json(courses);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Failed to get courses" });
  }
};

export const getCourseById = async (req, res) => {
  try {
    const course = await Courses.getById(req.params.id);
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json(course);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Failed to get course" });
  }
};

export const createCourse = async (req, res) => {
  try {
    const { title, description, video_links } = req.body;
    if (!title || !video_links) return res.status(400).json({ message: "Missing fields" });

    const id = await Courses.create({ title, description, video_links });
    res.status(201).json({ id, message: "Course created" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Failed to create course" });
  }
};

export const updateCourse = async (req, res) => {
  try {
    const { title, description, video_links } = req.body;
    await Courses.update(req.params.id, { title, description, video_links });
    res.json({ message: "Course updated" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Failed to update course" });
  }
};

export const deleteCourse = async (req, res) => {
  try {
    await Courses.delete(req.params.id);
    res.json({ message: "Course deleted" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Failed to delete course" });
  }
};
