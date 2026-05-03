import api from "../api/axios";

export const getStudents = (page = 0, size = 5, search = "") =>
  api.get(`/student_management?page=${page}&size=${size}&search=${search}`);

export const getStudentById = (id) =>
  api.get(`/student_management/${id}`);

export const createStudent = (student) =>
  api.post("/student_management", student);

export const updateStudent = (id, student) =>
  api.put(`/student_management/${id}`, student);

export const deleteStudent = (id) =>
  api.delete(`/student_management/${id}`);
