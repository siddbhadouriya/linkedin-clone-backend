const express = require("express");
const passport = require("passport");
const Skill = require("../models/Skill");

const router = express.Router();

router.post("/create",
passport.authenticate("jwt", {session:false}),
async(req, res) =>{
    const user = req.user;

    const {skillName} = req.body;
    if(!skillName){
        return res.status(402).json({err: "Invalid details"})
    }
    const skillObj = {skillName};
    const createdskill = await Skill.create(skillObj);

    user.skills.push(createdskill._id);
    await user.save();
    return res.status(200).json(createdskill)


});


module.exports = router;