import "../css/MovieCard.css";
import { FaHeart } from "react-icons/fa";
import { useState, useEffect } from "react";
import { Link, Outlet } from "react-router-dom";

function MovieCard({ data, addToFav }) {
	const [liked, setLiked] = useState(false);
	const savedData = JSON.parse(localStorage.getItem("favMovie")) || [];

	useEffect(() => {
		if (savedData.length > 0) {
			savedData.forEach(movie => {
				if (movie.imdbID === data.imdbID) {
					setLiked(true);
				}
			});
		}
	}, []);

	function clickHandler() {
		const newLiked = !liked;
		setLiked(newLiked);
		addToFav(data, newLiked);
	}

	return (
		<div className="movieCard">
			<div className="movieImage">
				<img src={data.Poster} alt={data.Title} />
			</div>
			<div className="movieContent">
				<h2 className="movieTitle">{data.Title}</h2>
				<p className="movieYear">
					{data.Year} ({data.Type})
				</p>
			</div>
			<div className="spaceBetween">
				<Link to={`/details/${data.imdbID}`}>
					<button className="movieDetailBtn">Details</button>
				</Link>
				<Outlet />
				<a className="movieFavBtn" onClick={clickHandler}>
					<FaHeart size={25} className={liked ? "liked" : ""} />
				</a>
			</div>
		</div>
	);
}

export default MovieCard;
