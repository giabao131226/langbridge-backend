const Roles = require("../../models/roles.model")
// [GET] "/permissions"
module.exports.index = async (req,res) => {
    try{
        const find = {
            "deleted": false
        }
        const roles = await Roles.find(find);
        res.json({"success": true,"roles": roles});
    }catch(error){
        console.log("Lỗi khi truy xuất các nhóm quyền: "+error);
    }
}

// [POST] "/permissions/create"
module.exports.create = async (req,res) => {
    try{
        if(req.body.title.trim().length ==0){
            return res.json({"success": false})
        }

        const result = await Roles.create(req.body);
        if(result){
            return res.json({"success": true});
        }
        return res.json({"success": false})

    }catch(error){
        console.log("Lỗi khi thêm nhóm quyền: "+error);
    }
}

// [PATCH] "/permissions/delete/:id"
module.exports.delete = async (req,res) => {
    try{
        const id = req.params.id;
        console.log(id);
        const result = await Roles.updateOne({"_id": id},{"deleted": true});
        console.log(result);
        return res.json({success: true});
    }catch(error){
        console.log("Lỗi khi xoá quyền: "+id);
        return res.json({"success": false,error: error});
    }
}