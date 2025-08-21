import {fetchFromTMDB} from '../services/tmdb.service.js';

export async function getTrendingTv(req, res) {
    try{
        const data = await fetchFromTMDB('https://api.themoviedb.org/3/trending/tv/day?language=en-US');
        const randomtv=data.results[Math.floor(Math.random() * data.results?.length)];
    
        res.json({success:true, content:randomtv});
    }catch(error){
        res.status(500).json({success:false, message:"INTERNAL SERVER ERROR"});
    }
}

export async function getTvTrailers(req, res) {
    const { id } = req.params;
    try {
        const data = await fetchFromTMDB(`https://api.themoviedb.org/3/tv/${id}/videos?language=en-US`); 

        if (!data.results || data.results.length === 0) {
            return res.status(404).json({ success: false, message: "No trailers found for this tv" });
        }

        res.json({ success: true, content: data.results });
    } catch (error) {
        console.error("Error fetching tv trailers:", error);
        
        if (error.message.includes('404')) {  
            return res.status(404).send(null);
        }

        res.status(500).json({ success: false, message: "INTERNAL SERVER ERROR" });
    }
}

// DIFERENT DETAILS ABOUT THE tv for ex - tv with id -123
export async function getTvDetails(req, res) {
    const { id } = req.params;

    try {
        // Fetch tv details from TMDB API
        const data = await fetchFromTMDB(`https://api.themoviedb.org/3/tv/${id}?language=en-US`);

        // Return success response
        res.status(200).json({ success: true, content: data });

    } catch (error) {
        console.error("Error fetching tv details:", error.message);

        // Handle 404 errors specifically
        if (error.response && error.response.status === 404) {
            return res.status(404).json({ success: false, message: "tv not found" });
        }

        // Generic internal server error response
        res.status(500).json({ success: false, message: "INTERNAL SERVER ERROR" });
    }
}


export async function getSimilarTvs(req, res) {
    const { id } = req.params;

    try {
        const data = await fetchFromTMDB(`https://api.themoviedb.org/3/tv/${id}/similar?language=en-US&page=1`);

        res.status(200).json({ success: true, similar: data.results });

    } catch (error) {
        console.error("Error fetching similar Tv:", error.message);

        res.status(500).json({ success: false, message: "INTERNAL SERVER ERROR" });
    }
}


export async function getTvsBycategory(req, res) {
    const { category } = req.params;

    try {
        const data = await fetchFromTMDB(`https://api.themoviedb.org/3/tv/${category}?language=en-US&page=1`);

        res.status(200).json({ success: true, content: data.results });

    } catch (error) {

        res.status(500).json({ success: false, message: "INTERNAL SERVER ERROR" });
    }
}