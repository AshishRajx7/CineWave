import express from "express";
import { getTrendingTv, getTvTrailers, getTvDetails, getSimilarTvs, getTvsBycategory } from "../controllers/tv.controller.js";

const router = express.Router();

router.get("/trending",getTrendingTv); // Tv -> to get only one for home screen
router.get("/:id/trailers",getTvTrailers); 
router.get("/:id/details",getTvDetails); 
router.get("/:id/similar",getSimilarTvs); 
router.get("/:category",getTvsBycategory); 

export default router;