import { useEffect, useState } from "react";
import { useContentStore } from "../store/content";
import axios from "axios";

const useGetTrendingContent = () => {
	const [trendingContent, setTrendingContent] = useState(null);
	const { contentType } = useContentStore();

	useEffect(() => {
		const getTrendingContent = async () => {
			try {
				const res = await axios.get(`/api/v1/${contentType}/trending`);

				// Log the response to check the structure
				console.log("API Response:", res.data);

				// Ensure res.data.content exists before setting state
				setTrendingContent(res.data?.content || res.data);
			} catch (error) {
				console.error("Error fetching trending content:", error);
			}
		};

		getTrendingContent();
	}, [contentType]);

	return { trendingContent };
};

export default useGetTrendingContent;
