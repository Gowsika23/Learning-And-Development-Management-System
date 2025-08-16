

import { Employees } from "../models/employees.model.js";

export const getAllEmployees = async (req, res) => {
  try {
    const employees = await Employees.getAll();
    res.json(employees);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Failed to fetch employees" });
  }
};

export const getEmployeeById = async (req, res) => {
  try {
    const employee = await Employees.getById(req.params.id);
    if (!employee) return res.status(404).json({ message: "Employee not found" });
    res.json(employee);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Failed to fetch employee" });
  }
};
