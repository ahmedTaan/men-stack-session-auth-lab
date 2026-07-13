const express = require("express")
const isSignedIn = require("../middleware/is-signed-in")
const Entry = require("../models/Entry")
const router = express.Router()

router.get("/new",isSignedIn, (req,res)=>{
    res.render("entries.ejs")
})
router.post("/new",isSignedIn, (req, res)=>{
    req.body.owner = req.session.user._id
    req.body.isPublic = Boolean(req.body.isPublic)
    let created = Entry.create(req.body)
    res.redirect("/")
})
router.get("/all", async (req,res)=>{
    let allEntries = await Entry.find({isPublic: true}).populate("owner")
    console.log(allEntries)
    res.render("all-entries.ejs", {allEntries})
})
router.get("/my-entries", isSignedIn, async (req, res)=>{
    let notAllEntries = await Entry.find({owner: req.session.user._id}).populate("owner")
    console.log(notAllEntries)
    res.render("all-entries.ejs", {allEntries: notAllEntries})
})

module.exports = router