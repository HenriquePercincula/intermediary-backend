import teacherRepository from "../repositories/TeacherRepository.js";

const saveTeacher = async (teacherModel) => {
  return teacherRepository.saveTeacher(teacherModel);
};

const getTeacherById = async (id) => {
  return teacherRepository.getTeacherById(id);
};

const getAllTeachers = async () => {
  return teacherRepository.getAllTeachers();
};

const deleteTeacherById = async (id) => {
  return teacherRepository.deleteTeacherById(id);
};

const updateTeacherById = async (id, teacherModel) => {
  return teacherRepository.updateTeacherById(id, teacherModel);
};

const service = {
  saveTeacher,
  getTeacherById,
  getAllTeachers,
  deleteTeacherById,
  updateTeacherById,
};

export default service;
