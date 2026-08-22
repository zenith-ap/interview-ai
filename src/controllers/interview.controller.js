const pdfParse = require("pdf-parse")
const genrateInterviewReport = require("../services/ai.service")
const interviewReportModel = require("../models/interviewReport.model")

async function genrateInterviewReportController(req,res){
    

    const resumeContent = pdfParse(req.file.buffer)
    const { selfDescription , jobDescription} = req.body

    const interviewReportByAi = await genrateInterviewReport({
        resume:resumeContent,
        selfDescription,
        jobDescription
    })

    const interviewReport = await interviewReportModel.create({
        user: req.user.id,
        resume: resumeContent,
        selfDescription,
        jobDescription,
        ...interviewReportByAi
    })

    res.status(201).json({
        message:"Interview Report genrated successfully",
        interviewReport
    })
}


module.exports = {genrateInterviewReportController} 