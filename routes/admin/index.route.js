const homeRoutes = require("./home.route");
const manageAccountRoutes = require("./manageAccount.route");
const managePostRoutes = require("./managePost.route");
const manageTestRoutes = require("./manageTest.route");
const rolesRoutes = require("./roles.route");
const permissionRoutes = require("./permissions.route");

module.exports = (app) => {
    app.use("/admin1", homeRoutes);
    app.use("/admin1/quan-ly-tai-khoan",manageAccountRoutes)
    app.use("/admin1/quan-ly-bai-dang",managePostRoutes)
    app.use("/admin1/quan-ly-bai-kiem-tra",manageTestRoutes)
    app.use("/admin1/quan-ly-nhom-quyen",rolesRoutes);
    app.use("/admin1/phan-quyen",permissionRoutes);
}