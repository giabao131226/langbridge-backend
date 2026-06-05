const express = require("express");
const router = express.Router();
const controller = require("../../controller/client/post.controller");
const storageMulter = require("../../helper/storageMulter.helper");
const multer = require("multer");
const upload = multer({storage: storageMulter()});
const cloudinary = require("cloudinary").v2;

cloudinary.config({
    cloud_name: 'dnlcvjrnb', 
  api_key: '345477329557222', 
  api_secret: 'FY8lP8RMpVvfypM7WcbmXukKbeA'
})

router.get("/",controller.getPost);
router.post("/create",upload.array('images'),async (req,res,next) => {
    try{
        const result = await cloudinary.uploader.upload(req.files[0].path);
        req.body.thumbnail = "http://localhost:5000/" + result.url;
    }catch(error){
        console.log(error);
        return res.json({success: false,message: error});
    }
    next();
},controller.create);

module.exports = router;