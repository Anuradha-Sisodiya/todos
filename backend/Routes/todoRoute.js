import {Router} from "express";
import {todoCreate, todoShow, todoUpdate, todoDeleteAll, 
    todoDelete} from "../Controllers/todoController.js";

const router = Router();

router.post("/todoCreate",todoCreate)
router.get("/todoShow",todoShow)
router.put("/todoUpdate/:id",todoUpdate)
router.delete("/todoDelete/:id",todoDelete)
router.delete("/deleteall",todoDeleteAll)

export default router;