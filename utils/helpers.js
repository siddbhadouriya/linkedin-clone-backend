
const jwt = require("jsonwebtoken");
exports  ={};
exports.getToken = (email, user)=>{
    const token = jwt.sign({identifier: user._id}, "thisIsSuppsedToBeSecret");

    return token;


};
module.exports = exports;