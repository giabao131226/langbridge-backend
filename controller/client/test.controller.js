
const Test = require("../../models/test2.model");
const Question = require("../../models/test.model");
const Answer = require("../../models/answer.model");
const TestHistory = require("../../models/test-history.model");
const AnswerSelected = require("../../models/answer-selected.model");

// module.exports.getExam = async (req,res) => {
//     const id = req.params.id;

//     const data =  await Test.find({IDBKT: id})

//     if(data.length>0){
//         return res.json({"success": true,"data": data})
//     }
//     res.json({success: false})
// }

// module.exports.getAnswer = async (req,res) => {
//     const idCauHoi = req.params.id;

//     const data = await Answer.find({IDCauHoi: idCauHoi})

//     if(data.length>0){
//         return res.json({success: true,listAnswer: data})
//     }
//     res.json({success: false});
// }

// module.exports.getPoint = async (req,res) => {

//     const answer = req.body.answer
//     const totalQuestion = req.body.totalQuestion
//     const pointPerTotal = parseFloat((10/totalQuestion).toFixed(2))

//     const results = await Promise.all(answer.map(async (item) => {
//         const value = await Answer.find({"IDCauHoi": item.questionID,isCorrect: true})
//         if(value.tieuDe == item.value) return item;
//         return null;
//     })  
//     )
//     const correct = results.filter(item => item !== null)

//     const point = (correct.length*pointPerTotal);

//     res.json({
//         "success": true,
//         "mark": point,
//         "countCorrect": correct.length,
//         "totalQuestion": totalQuestion
//     })

// }

// [GET] /test/
module.exports.getExam = async (req, res) => {
    try {
        const listTest = await Test.find();
        console.log(listTest);

        return res.json({ "success": true, "listTest": listTest });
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