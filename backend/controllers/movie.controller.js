import {fetchFromTMDB} from '../services/tmdb.service.js';

export async function getTrendingMovie(req, res) {
    try{
        const data = await fetchFromTMDB('https://api.themoviedb.org/3/trending/movie/day?language=en-US');
        const randomMovie=data.results[Math.floor(Math.random() * data.results?.length)];
    
        res.json({success:true, content:randomMovie});
    }catch(error){
        res.status(500).json({success:false, message:"INTERNAL SERVER ERROR"});
    }
}

export async function getMovieTrailers(req, res) {
    const { id } = req.params;
    try {
        const data = await fetchFromTMDB(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`); 

        if (!data.results || data.results.length === 0) {
            return res.status(404).json({ success: false, message: "No trailers found for this movie" });
        }

        res.json({ success: true, content: data.results });
    } catch (error) {
        console.error("Error fetching movie trailers:", error);
        
        if (error.message.includes('404')) {  
            return res.status(404).send(null);
        }

        res.status(500).json({ success: false, message: "INTERNAL SERVER ERROR" });
    }
}

// DIFERENT DETAILS ABOUT THE MOVIE for ex - movie with id -123
export async function getMovieDetails(req, res) {
    const { id } = req.params;

    try {
        // Fetch movie details from TMDB API
        const data = await fetchFromTMDB(`https://api.themoviedb.org/3/movie/${id}?language=en-US`);

        // Return success response
        res.status(200).json({ success: true, content: data });

    } catch (error) {
        console.error("Error fetching movie details:", error.message);

        // Handle 404 errors specifically
        if (error.response && error.response.status === 404) {
            return res.status(404).json({ success: false, message: "Movie not found" });
        }

        // Generic internal server error response
        res.status(500).json({ success: false, message: "INTERNAL SERVER ERROR" });
    }
}


export async function getSimilarMovies(req, res) {
    const { id } = req.params;

    try {
        const data = await fetchFromTMDB(`https://api.themoviedb.org/3/movie/${id}/similar?language=en-US&page=1`);

        res.status(200).json({ success: true, similar: data.results });

    } catch (error) {
        console.error("Error fetching similar movies:", error.message);

        res.status(500).json({ success: false, message: "INTERNAL SERVER ERROR" });
    }
}


export async function getMoviesBycategory(req, res) {
    const { category } = req.params;

    try {
        const data = await fetchFromTMDB(`https://api.themoviedb.org/3/movie/${category}?language=en-US&page=1`);

        res.status(200).json({ success: true, content: data.results });

    } catch (error) {

        res.status(500).json({ success: false, message: "INTERNAL SERVER ERROR" });
    }
}