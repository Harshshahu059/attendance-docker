import {allDropDownData} from "../controller/dropDownController/dropDownController.js";
import { Router } from "express";

const router = Router()

router.route('/alldropdowndata').get(allDropDownData)

export default router