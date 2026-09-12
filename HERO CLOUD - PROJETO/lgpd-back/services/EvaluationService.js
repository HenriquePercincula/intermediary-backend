import evaluationRepository from "../repositories/EvaluationRepository.js";

const saveEvaluation = async (evaluationModel) => {
  return evaluationRepository.saveEvaluation(evaluationModel);
};

const getEvaluationById = async (id) => {
  return evaluationRepository.getEvaluationById(id);
};

const getAllEvaluations = async () => {
  return evaluationRepository.getAllEvaluations();
};

const deleteEvaluationById = async (id) => {
  return evaluationRepository.deleteEvaluationById(id);
};

const updateEvaluationById = async (id, evaluationModel) => {
  return evaluationRepository.updateEvaluationById(id, evaluationModel);
};

const service = {
  saveEvaluation,
  getEvaluationById,
  getAllEvaluations,
  deleteEvaluationById,
  updateEvaluationById,
};

export default service;
