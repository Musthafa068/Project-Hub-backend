// const projects = require('../modal/projectModal')

// // project add
// exports.addProject = async (req, res) => {

//     console.log("inside add project controller");

//     const { title, language, github, link, overview } = req.body

//     const userId = req.userId
//     const prjctImg = req.file.filename

//     // res.status(200).json("add project request received")
//     console.log(title, language, github, link, overview, prjctImg);

//     //check already exist github link in db

//     try {
//         const existingProject = await projects.findOne({ github })

//         if (existingProject) {
//             res.status(406).json("project already added to ur db")
//         } else {
//             const newProject = new projects({ title, language, github, link, overview, prjctImg, userId })
//             await newProject.save()
//             res.status(200).json(newProject)
//         }
//     } catch (err) {

//         res.status(401).json(err)
//     }

// }


// // for 3 project for home page
// exports.getHomeProjectController = async (req,res)=>{
//     console.log("inside getHomeProjectController")

//     try{
//         const homeProjects = await projects.find().limit(3)
//         // if getsuccessfully then return
//         res.status(200).json(homeProjects)
//     }catch(err){
//         res.status(401).json(err)
//     }
// }


// // for allprojects
// exports.allProjectController = async (req,res)=>{
//     console.log("inside allProjectController")

//     try{
//         const allProjects = await projects.find()
//         // if getsuccessfully then return
//         res.status(200).json(allProjects)
//     }catch(err){
//         res.status(401).json(err)
//     }
// }


// // for a specific user projects
// exports.getUserProjectController = async (req,res)=>{
//     console.log("inside getUserProjectController")

//     const userId=req.userId

//     try{
//         const userProject = await projects.find({userId})
//         // if getsuccessfully then return
//         res.status(200).json(userProject)
//     }catch(err){
//         res.status(401).json(err)
//     }
// }


// exports.updateProjectController=async(req,res)=>{
//     console.log("inside updateProjectController");

//     const {pid}=req.params
//     const {title,language,github,link,overview,prjctImg}=req.body
//     const uploadImg=req.file?req.file.filename:prjctImg
//     const {userId}=req.userId

//     try{
//         const updatedProject=await projects.findByIdAndDelete({_id:pid},{title,language,github,link,overview,prjctImg:uploadImg,userId},{new:true}) 
//         await updatedProject.save()
//         res.status(200).json(updatedProject)
//     }
//     catch(err){
//         res.status(401).json(err)
//     }
    
// }













const projects = require('../modal/projectModal')

// project add
exports.addProject = async (req, res) => {
  console.log("inside add project controller")

  const { title, language, github, link, overview } = req.body
  const userId = req.userId
  const prjctImg = req.file.filename

  try {
    const existingProject = await projects.findOne({ github, userId })

    if (existingProject) {
      return res.status(406).json("project already added to your db")
    }

    const newProject = new projects({
      title,
      language,
      github,
      link,
      overview,
      prjctImg,
      userId
    })
    await newProject.save()
    res.status(200).json(newProject)
  } catch (err) {
    res.status(500).json(err)
  }
}

// get home projects (limit 3)
exports.getHomeProjectController = async (req, res) => {
  try {
    const homeProjects = await projects.find().limit(3)
    res.status(200).json(homeProjects)
  } catch (err) {
    res.status(500).json(err)
  }
}

// get all projects
exports.allProjectController = async (req, res) => {
  try {
    const allProjects = await projects.find()
    res.status(200).json(allProjects)
  } catch (err) {
    res.status(500).json(err)
  }
}

// get user projects
exports.getUserProjectController = async (req, res) => {
  const userId = req.userId
  try {
    const userProjects = await projects.find({ userId })
    res.status(200).json(userProjects)
  } catch (err) {
    res.status(500).json(err)
  }
}

// update project
exports.updateProjectController = async (req, res) => {
  console.log("inside updateProjectController")

  const { pid } = req.params
  const { title, language, github, link, overview, prjctImg } = req.body
  const uploadImg = req.file ? req.file.filename : prjctImg
  const userId = req.userId

  try {
    const updatedProject = await projects.findByIdAndUpdate(
      pid,
      { title, language, github, link, overview, prjctImg: uploadImg, userId },
      { new: true }
    )
    res.status(200).json(updatedProject)
  } catch (err) {
    res.status(500).json(err)
  }
}



exports.deleteProjectController = async (req, res) => {
    const { pid } = req.params;
    const userId = req.userId; 

    try {
        const deleted = await projects.findOneAndDelete({ _id: pid, userId });
        if (!deleted) return res.status(404).json("Project not found");

        res.status(200).json({ message: "Project deleted successfully", deletedId: pid });
    } catch (err) {
        console.error(err);
        res.status(500).json(err);
    }
};




// Get single project
exports.getSingleProjectController = async (req, res) => {
  const { id } = req.params;
  try {
    const project = await projects.findById(id);
    if (!project) return res.status(404).json("Project not found");
    res.status(200).json(project);
  } catch (err) {
    res.status(500).json(err);
  }
};
