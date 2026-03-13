import express from "express";
import { categorieswallpaper, wallpaper } from "../controller/wallpaper.controller.js";
const Router = express.Router();
Router.route('/wallpaper').get(wallpaper)
Router.route('/categorieswallpaper').get(categorieswallpaper)
export default Router;