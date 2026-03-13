import { categoriesdata } from "../data/categoriesdata.js"
import { wallpaperdata } from "../data/wallpaperdata.js"

export const wallpaper = (req,res) =>{
    res.status(200).json({
        data:wallpaperdata
    })
}

export const categorieswallpaper= (req,res) =>{
    res.status(200).json({
        data:categoriesdata
    })
}
