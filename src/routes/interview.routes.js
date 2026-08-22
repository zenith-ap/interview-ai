const express = require('express')
const authMiddleware = require("../middlewares/auth.middleware")
const interviewController = require("../controllers/interview.controller")
const uplaod = require("../middlewares/file.middleware")
const upload = require('../middlewares/file.middleware')


const interviewRouter = express.Router()


interviewRouter.post("/", authMiddleware.authUser,upload.single("resume"), interviewController.genrateInterviewReportController)

module.exports = interviewRouter