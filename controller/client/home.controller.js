
const Users = require('../../models/user.model')
const TestHistory = require("../../models/test-history.model");
const Test = require("../../models/test2.model");
const validate = require('../../helper/validate.helper')
const AnswerSelected = require("../../models/answer-selected.model");
const Answer = require("../../models/answer.model")
const jwt = require("jsonwebtoken");

module.exports.home = async (req, res) => {
    const user = await Users.find({})
    res.json(user);
}

// Xử lý đăng ký
module.exports.signUp = async (req, res) => {
    try {
        const account = req.body;
        if (!validate.validateName(account.userName)) {
            return res.json({
                success: false,
                message: "Username must be 6–16 characters long and contain only letters and numbers.",
                possition: "userName"
            })
        }
        if (!validate.validatePassword(account.passWord)) {
            return res.json({
                success: false,
                message: "Password must be at least 8 characters long and contain only letters or numbers.",
                possition: "passWord"
            })
        }
        if (account.passWord != account.confirmpassWord) {
            return res.json({
                success: false,
                message: "Confirm that the password is not the same as the password.",
                possition: "confirmpassWord"
            })
        }
        if (!validate.validateEmail(account.email)) {
            return res.json({
                success: false,
                message: "Please enter a valid email address (e.g., example@gmail.com).",
                possition: "email"
            })
        }
        if (!validate.validatePhone(account.phone)) {
            return res.json({
                success: false,
                message: "Please enter a valid Vietnamese phone number.",
                possition: "phone"
            })
        }

        const trungUserName = await Users.find({ userName: account.userName })
        const trungEmail = await Users.find({ email: account.email })
        const trungSoDienThoai = await Users.find({ phone: account.phone })

        if (trungUserName.length > 0) {
            return res.json({
                success: false,
                message: "The Username already exists!!",
                possition: "userName"
            })
        } else if (trungEmail.length > 0) {
            return res.json({
                success: false,
                message: "The Email already exists!!",
                possition: "email"
            })
        } else if (trungSoDienThoai.length > 0) {
            return res.json({
                success: false,
                message: "The Phone Number already exists!!",
                possition: "phone"
            })
        }

        const user = await Users.create(req.body);
        return res.status(200).json({ user })
    } catch (error) {
        console.log(error)
    }

}
// 

module.exports.signIn = async (req, res) => {
    try {
        const account = req.body;

        if (!validate.validateName(account.userName)) {
            return res.json({
                success: false,
                message: "Username must be 6–16 characters long and contain only letters and numbers.",
                possition: "userName"
            })
        }
        if (!validate.validatePassword(account.passWord)) {
            return res.json({
                success: false,
                message: "Password must be at least 8 characters long and contain only letters or numbers.",
                possition: "passWord"
            })
        }

        const user = await Users.findOne({ userName: account.userName, passWord: account.passWord });
        const token = jwt.sign({ "userName": user.userName, "email": user.email, "phone": user.phone, "status": user.status, "avatar": user.avatar, "id": user._id, "level": user.level }, "daylachiakhoa", { expiresIn: "24h" });
        console.log(token);
        if (!user) {
            return res.json({
                success: false,
                message: "Incorrect account or password!!"
            })
        }
        return res.status(200).json({ success: true, token: token })

    } catch (error) {
        console.log(error)
    }
}

// [GET] /test-history
module.exports.GetTestHistory = async (req, res) => {
    try {
        const IDAccount = req.params.id;
        console.log(IDAccount);
        const countTestHistory = await TestHistory.countDocuments({ "IDAccount": IDAccount });
        const countTest = await Test.countDocuments({ "deleted": false, "status": "active" });
        const listTest = await TestHistory.find({"IDAccount": IDAccount}).populate("IDTest");
        return res.json({
            "success": true, "detail": {
                "countTestHistory": countTestHistory,
                "countTest": countTest
            },
            listTest: listTest
        })
    } catch (error) {
        console.log(error);
        return res.json({ "success": false, "message": error });
    }
}
// [GET] /test-history/a/:id
module.exports.GetHistoryA = async (req,res) => {
    try{
        const idAccount = req.params.idAccount;
        console.log(idAccount);
        const listTestHistory = await TestHistory.find({"IDAccount": idAccount});
        return res.json({
            "success": true,
            "listTestHistory": listTestHistory
        })
    }catch(error){
        console.log(error);
        return res.json({"success": false});
    }
}
// [GET] /test-history/detail/:id
module.exports.GetTestHistoryDetail = async (req,res) => {
    const idTest = req.params.idTest;
    const idAccount = req.params.idAccount;
    console.log(idTest,idAccount);

    const testHistoryResult = await TestHistory.findOne({"IDAccount": idAccount,"IDTest": idTest}).populate("IDTest");
    const answerSelected = await AnswerSelected.find({"testHistoryID": testHistoryResult._id}).populate("IDQuestion");
    const listQuestion = answerSelected.map((item) => {
        return item.IDQuestion;
    })
    const listTestHistory = await Promise.all(answerSelected.map(async (item) => {
        const answer = await Answer.find({"IDCauHoi": item.IDQuestion._id});
        const data = {
            "IDSelectedAnswer": item.IDSelectedAnswer,
            "testHistoryID": item.testHistoryID,
            "IDQuestion": {
                ...item.IDQuestion.toObject(),
                "answer": answer
            }
        }
        return data;
    }))
    return res.json({"success": true,"testHistoryDetail": testHistoryResult,"listTestHistory": listTestHistory});
    
    
}
