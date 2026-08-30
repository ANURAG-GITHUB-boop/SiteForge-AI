import { Router} from "express";
import { createProject, deleteProject, getProject, getPublicProject, listProjects, publishProject, updateProjectsFiles } from "../controllers/projectController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
const projectRouter = Router();
//public route
projectRouter.get("/public/:id", getPublicProject)
//protect all following routes 
projectRouter.use(authMiddleware)

projectRouter.post("/", createProject)
projectRouter.get("/", listProjects)
projectRouter.get("/:id", getProject)
projectRouter.delete("/:id", deleteProject)
projectRouter.put("/:id/files", updateProjectsFiles)
projectRouter.post("/:id/publish", publishProject)

//chat
projectRouter.post("/:id/chat", chat)
export default projectRouter;




