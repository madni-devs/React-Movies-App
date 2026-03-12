import "../css/MovieList.css";
import MovieCard from "./MovieCard.jsx";
import { BsFillExclamationCircleFill } from "react-icons/bs";

function MovieList({ data, setFav }) {
	if (data.length == 0) {
		return (
			<div className="movieNotFound">
				<BsFillExclamationCircleFill className="icon" />
				<h2 className="notFoundHeading">Movie Not Found.</h2>
				<p className="notFoundParagraph">try searching with another keyword.</p>
			</div>
		);
	}

	function addToFav(movie, isLiked) {
		if (isLiked) {
			setFav(prev => {
				if (prev.some(m => m.imdbID === movie.imdbID)) return prev;

				return [...prev, movie];
			});
		} else {
			setFav(prev => prev.filter(m => m.imdbID !== movie.imdbID));
		}
	}

	return (
		<div className="movieList">
			{data.map(data => {
				return <MovieCard key={data.imdbID} data={data} addToFav={addToFav} />;
			})}
		</div>
	);
}

export default MovieList;
