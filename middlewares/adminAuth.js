const jwt = require("jsonwebtoken");
const { JwT_ADMIN_PASSWORD } = require("../config")
function adminAuth (req, res, next) {
    const token = req.headers.token;
    const decoded = jwt.verify(token, JwT_ADMIN_PASSWORD);

    if(decoded) {
        req.userId = decoded.id;
        next();
    } else {
        res.status(403).json({
            message: "You are not signed in"
        });
        return
    }
}

module.exports = {
    adminAuth: adminAuth
}