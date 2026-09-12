import express from "express";

let router = express.Router();

import teacherService from "../services/TeacherService.js";

router.post("/addTeacher", async (req, res) => {
  const teacherModel = {
    name: req.body.name,
  };
  const teacher = await teacherService.saveTeacher(teacherModel);
  return res.status(200).json(teacher);
});

router.get("/getAllTeachers", async (req, res) => {
  const allTeachers = await teacherService.getAllTeachers();
  return res.status(200).json(allTeachers);
});

router.get("/getteacher/:id", async (req, res) => {
  const teacher = await teacherService.getTeacherById(req.params.id);
  return res.status(200).json(teacher);
});

router.delete("/deleteTeacher/:id", async (req, res) => {
  const teacher = await teacherService.deleteTeacher(req.params.id);
  return res.status(200).json(teacher);
});

router.put("/updateTeacher/:id", async (req, res) => {
  const teacherModel = {
    name: req.body.name,
  };
  const teacher = await teacherService.updateTeacherById(
    req.params.id,
    teacherModel,
  );
  return res.status(200).json(teacher);
});

export default router;
