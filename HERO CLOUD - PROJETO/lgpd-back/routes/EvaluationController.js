import express from "express";

let router = express.Router();

import evaluationService from "../services/EvaluationService.js";

router.post("/addEvaluation", async (req, res) => {
  const evaluationModel = {
    concept: req.body.concept,
  };
  const evaluation = await evaluationService.saveEvaluation(evaluationModel);
  return res.status(200).json(evaluation);
});

router.get("/getAllEvaluations", async (req, res) => {
  const allEvaluations = await evaluationService.getAllEvaluations();
  return res.status(200).json(allEvaluations);
});

router.get("/getEvaluation/:id", async (req, res) => {
  const evaluation = await evaluationService.getEvaluationById(req.params.id);
  return res.status(200).json(evaluation);
});

router.delete("/deleteEvaluation/:id", async (req, res) => {
  const evaluation = await evaluationService.deleteEvaluation(req.params.id);
  return res.status(200).json(evaluation);
});

router.put("/updateEvaluation/:id", async (req, res) => {
  const evaluationModel = {
    concept: req.body.concept,
  };
  const evaluation = await evaluationService.updateEvaluationById(
    req.params.id,
    evaluationModel,
  );
  return res.status(200).json(evaluation);
});

export default router;
