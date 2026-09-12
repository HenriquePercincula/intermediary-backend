import express from "express";

let router = express.Router();

import userService from "../services/UserService.js";

router.post("/addUser", async (req, res) => {
  const userModel = {
    first_name: req.body.first_name,
    last_name: req.body.last_name,
    email: req.body.email,
    gender: req.body.gender,
  };
  const user = await userService.saveUser(userModel);
  return res.status(200).json(user);
});

router.get("/getAllUsers", async (req, res) => {
  const allUsers = await userService.getAllUsers();
  return res.status(200).json(allUsers);
});

router.get("/getuser/:id", async (req, res) => {
  const user = await userService.getUserById(req.params.id);
  return res.status(200).json(user);
});

router.delete("/deleteUser/:id", async (req, res) => {
  const user = await userService.deleteUser(req.params.id);
  return res.status(200).json(user);
});

router.put("/updateUser/:id", async (req, res) => {
  const userModel = {
    first_name: req.body.first_name,
    last_name: req.body.last_name,
    email: req.body.email,
    gender: req.body.gender,
  };
  const user = await userService.updateUserById(req.params.id, userModel);
  return res.status(200).json(user);
});

export default router;
