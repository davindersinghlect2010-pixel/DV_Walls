import express from "express";
import { wallpaperupload } from "../controller/admin.controller.js";

const Router = express.Router();
Router.route('/wallpaperupload').get(wallpaperupload)
export default Router