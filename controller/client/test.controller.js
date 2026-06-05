
const Test = require("../../models/test2.model");
const Question = require("../../models/test.model");
const Answer = require("../../models/answer.model");
const TestHistory = require("../../models/test-history.model");
const AnswerSelected = require("../../models/answer-selected.model");


// [GET] /test/
module.exports.getExam = async (req, res) => {
    try {
        const listTest = await Test.find();
        const listTestNew = await Promise.all(listTest.map(async (item) => {
            const find = await TestHistory.find({"IDTest": item._id});
            if(find.length > 0){
                return {
                    ...item.toObject(),
                    "isDone": true
                }   
            }
            return {
                    ...item.toObject(),
                    "isDone": false
                }   
        }))
        return res.json({ "success": true, "listTest": listTestNew });
    } catch (error) {
        return res.json({ "success": false, "message": error });
    }
}

// [GET] /test/get-test/:id
module.exports.getTest = async (req, res) => {
    const id = req.params.id;
    try {
        const testDetail = await Test.findOne({ "_id": id });
        const questions = await Question.find({ "IDTest": testDetail._id });
        if (questions.length > 0) {
            const listQuestion = await Promise.all(questions.map(async (item) => {
                const answer = await Answer.find({ "IDCauHoi": item._id });
                return {
                    ...item.toObject(),
                    "answer": answer
                }
            }))
            console.log(listQuestion);
            return res.json(
                {
                    "success": true,
                    "testDetail": testDetail,
                    "listQuestion": listQuestion
                })
        }
        return res.json({ "success": false })

    } catch (error) {
        console.log(error);
        return res.json({ "success": false })
    }
}

// [POST] /test/submit
module.exports.SubmitTest = async (req, res) => {
    const dataSubmit = req.body;
    let soCauDung = 0;
    dataSubmit.answer.forEach((item) => {
        if (item.isCorrect) soCauDung += 1;
    })
    const score = (parseFloat(((soCauDung / dataSubmit.totalQuestion) * 10).toFixed(2)));
    console.log("Số câu đúng là: " + soCauDung);
    if (dataSubmit) {
        try {
            const testHistoryDetail = {
                "IDAccount": dataSubmit.IDAccount,
                "IDTest": dataSubmit.IDTest,
                "timeTaken": dataSubmit.timeTaken,
                "testTaken": new Date(dataSubmit.testTaken).toLocaleString("vi-VN"),
                "score": score
            }
            const testHistoryResult = await TestHistory.create(testHistoryDetail);
            const answerSelectedResult = await Promise.all(dataSubmit.answer.map(async (item) => {
                await AnswerSelected.create({
                    "IDQuestion": item.questionID,
                    "testHistoryID": testHistoryResult._id,
                    "IDSelectedAnswer": item.answerID
                })
            }))

            return res.json({"success": true,
                "detailSubmit":{
                    "countCorrect": soCauDung,
                    "mark": score,
                    "totalQuestion": dataSubmit.totalQuestion
            }});
        }catch(error){
            console.log(error);
            return res.json({"success": false,"message": error});
        }
    }
}