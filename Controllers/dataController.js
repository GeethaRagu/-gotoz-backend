
import Data from "../Models/dataSchema.js";

export const saveData = async (req, res) => {
  try {
    const { username, ...body } = req.body;
    console.log(body);
    const uploadedFiles = req.files || [];

    const answersToSave = [];

    for (let i = 1; i <= 14; i++) {
      const questionId = `Q${i}`;
      const answerKey = `${questionId}_answer`;
      const fileKey = `${questionId}_file`;

      const answer = body[answerKey];

      const fileObject = uploadedFiles.find((f) => f.fieldname === fileKey);

      if (answer) {
        answersToSave.push({
          questionId: questionId,
          answer: answer,
          filePath: fileObject ? fileObject.path : null,
        });
      }
    }

    const newData = new Data({
      username,
      answers: answersToSave,
    });

    await newData.save();

    res.status(201).json({
      message: "Data saved successfully",
      username: username,
      totalQuestionsSaved: answersToSave.length,
      totalFilesUploaded: uploadedFiles.length,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error while saving data" });
  }
};

export const getData = async (req, res) => {
  try {
    const allData = await Data.find({});

    const dataWithUrls = allData.map((submission) => ({
      _id: submission._id,
      username: submission.username,
      submissionDate: submission.submissionDate,

      answers: submission.answers.map((qa) => ({
        questionId: qa.questionId,
        answer: qa.answer,

        fileUrl: qa.filePath
          ? `/uploads/${qa.filePath.split(/[\\/]/).pop()}`
          : null,
      })),
    }));

    res.status(200).json(dataWithUrls);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error while fetching data" });
  }
};
