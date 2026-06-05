const Roles = require("../../models/roles.model");

// [GET] "admin1/phan-quyen"
module.exports.index = async (req, res) => {
    try {
        const roles = await Roles.find({ "deleted": false });
        return res.json({ "success": true, "roles": roles });
    } catch (error) {
        console.log("Lỗi khi lấy dữ liệu trang Phân Quyền: " + error);
    }
}

// [PATCH] "admin1/phan-quyen/update"
module.exports.update = async (req, res) => {
    try {
        const data = req.body;
        console.log(data);
        if (data) {
            await Promise.all(
                data.map(async (item) =>{
                    const result = await Roles.updateOne({"_id": item.id},{"permissions": item.permission});
            }));
            return res.json({ "success": true });
        }
    } catch (error) {
        console.log("Lỗi khi update tài khoản: " + error);
        return res.json({ "success": false, "message": error });
    }
}


