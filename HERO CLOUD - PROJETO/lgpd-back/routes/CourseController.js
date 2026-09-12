import express from "express";

let router = express.Router();

import courseService from "../services/CourseService.js";

router.post("/addCourse", async (req, res) => {
  const courseModel = {
    name: req.body.name,
  };
  const course = await courseService.saveCourse(courseModel);
  return res.status(200).json(course);
});

router.get("/getAllCourses", async (req, res) => {
  const allCourses = await courseService.getAllCourses();
  return res.status(200).json(allCourses);
});

router.get("/getcourse/:id", async (req, res) => {
  const course = await courseService.getCourseById(req.params.id);
  return res.status(200).json(course);
});

router.delete("/deleteCourse/:id", async (req, res) => {
  const course = await courseService.deleteCourse(req.params.id);
  return res.status(200).json(course);
});

router.put("/updateCourse/:id", async (req, res) => {
  const courseModel = {
    name: req.body.name,
  };
  const course = await courseService.updateCourseById(
    req.params.id,
    courseModel,
  );
  return res.status(200).json(course);
});

export default router;
