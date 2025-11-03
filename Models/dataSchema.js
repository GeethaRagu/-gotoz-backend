// dataSchema.js (REQUIRED CHANGE)
import mongoose from "mongoose";

const assessmentAnswerSchema = new mongoose.Schema({
  questionId: String, 
  answer: String, 
  filePath: {

    type: String,
    default: null,
  },
});

const dataSchema = new mongoose.Schema({
  username: String,

  answers: [assessmentAnswerSchema],
  submissionDate: {
    type: Date,
    default: Date.now,
  },
});

const Data = mongoose.model("Data", dataSchema);
export default Data;
