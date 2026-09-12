import courseRepository from "../repositories/CourseRepository.js";

const saveCourse = async (courseModel) => {
  return courseRepository.saveCourse(courseModel);
};

const getCourseById = async (id) => {
  return courseRepository.getCourseById(id);
};

const getAllCourses = async () => {
  return courseRepository.getAllCourses();
};

const deleteCourseById = async (id) => {
  return courseRepository.deleteCourseById(id);
};

const updateCourseById = async (id, courseModel) => {
  return courseRepository.updateCourseById(id, courseModel);
};

const service = {
  saveCourse,
  getCourseById,
  getAllCourses,
  deleteCourseById,
  updateCourseById,
};

export default service;
