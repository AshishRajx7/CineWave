import express from "express";
import { getTrendingMovie } from "../controllers/movie.controller.js";
import { getMovieTrailers } from "../controllers/movie.controller.js";
import { getMovieDetails } from "../controllers/movie.controller.js";
import { getSimilarMovies } from "../controllers/movie.controller.js";
import { getMoviesBycategory } from "../controllers/movie.controller.js";

const router = express.Router();
router.get("/trending",getTrendingMovie); // Movie -> to get only one for home screen
router.get("/:id/trailers",getMovieTrailers); 
router.get("/:id/details",getMovieDetails); 
router.get("/:id/similar",getSimilarMovies); 
router.get("/:category",getMoviesBycategory); 



export default router;