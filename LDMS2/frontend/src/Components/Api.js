// src/Components/Api.js
import axios from "axios";
import { jwtDecode } from "jwt-decode";

const API = axios.create({
  baseURL: "http://localhost:5000/api", // backend base URL
});

// Attach token if available
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

//
// ------------------ AUTH ------------------
//
export const registerUser = async (formData) =>
  (await API.post("/auth/signup", formData)).data;

export const loginUser = async (formData) => {
  const { data } = await API.post("/auth/login", formData);
  if (data.token) {
    localStorage.setItem("token", data.token);
    const decoded = jwtDecode(data.token);
    localStorage.setItem("user", JSON.stringify(decoded));
  }
  return data;
};

export const logoutUser = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

export const getCurrentUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

//
// ------------------ USERS ------------------
//
export const getAllUsers = async () =>
  (await API.get("/users")).data;

//
// ------------------ ADMIN ------------------
//
export const getAllRequests = async () =>
  (await API.get("/requests")).data;

export const getRequestById = async (id) =>
  (await API.get(`/requests/${id}`)).data;

export const acceptRequest = async (id) =>
  (await API.post(`/requests/${id}/accept`)).data;

export const rejectRequest = async (id) =>
  (await API.post(`/requests/${id}/reject`)).data;

export const getAllEmployeesAdmin = async () =>
  (await API.get("/admin/employees")).data;

export const getAssignedEmployees = async (courseId) =>
  (await API.get(`/courses/${courseId}/employees`)).data;

export const assignCourse = async (courseId, employeeId) =>
  (await API.post(`/courses/${courseId}/assign`, { employeeId })).data;

export const getAllCourses = async () =>
  (await API.get("/courses")).data;

export const getAllAssessments = async () =>
  (await API.get("/assessments")).data;

export const createCourse = async (courseData) =>
  (await API.post("/courses", courseData)).data;

export const createAssessmet = async (assessmentData) =>
  (await API.post("/assessments", assessmentData)).data;

export const editCourse = async (id, courseData) =>
  (await API.put(`/courses/${id}`, courseData)).data;

export const getAllCourseProgress = async () =>
  (await API.get("/progress")).data;

export const getAllFeedbacks = async () =>
  (await API.get("/feedbacks")).data;

export const updateAssessment = async (id, updatedData) =>
  (await API.put(`/assessments/${id}`, updatedData)).data;

//
// ------------------ EMPLOYEE ------------------
//
export const getAssignments = async () =>
  (await API.get("/assignments")).data;

export const getCourseProgress = async (courseId) =>
  (await API.get(`/progress/${courseId}`)).data;

export const updateCourseProgress = async (courseId, progressData) =>
  (await API.put(`/progress/${courseId}`, progressData)).data;

export const getEmployeeAssessments = async () =>
  (await API.get("/employee/assessments")).data;

export const submitFeedback = async (feedbackData) =>
  (await API.post("/feedbacks", feedbackData)).data;

export const getAssessment = async (id) =>
  (await API.get(`/assessments/${id}`)).data;

export const submitAssessment = async (id, answers) =>
  (await API.post(`/assessments/${id}/submit`, { answers })).data;

//
// ------------------ MANAGER ------------------
//
export const getRequests = async () =>
  (await API.get("/requests")).data;

export const getAllEmployees = async () =>
  (await API.get("/employees")).data;

export const createRequest = async (requestData) =>
  (await API.post("/requests", requestData)).data;
