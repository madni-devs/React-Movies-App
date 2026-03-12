import "../css/Details.css";
import useFetch from "../hooks/useFetch.jsx";
import ApiError from "./ApiError.jsx";
import Loading from "./Loading.jsx";
import Header from "./Header.jsx";
import { FaStar } from "react-icons/fa";
import { useParams, useNavigate } from "react-router-dom";

function Details() {
	const { id } = useParams();
	const navigate = useNavigate();

	const { data, error, loading } = useFetch(
		`https://www.omdbapi.com/?i=${id}&apikey=68d3f685`
	);

	const {
		data: trailerData,
		error: trailerError,
		loading: trailerLoading
	} = useFetch(
		data?.Title
			? `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${data.Title}+official+trailer&type=video&key=AIzaSyDiAGAU7cNT2dpcAWFMK7dKWhVlaHUQ26k`
			: null
	);

	const trailerId = trailerData?.items?.[0]?.id?.videoId || null;

	if (error) {
		return <ApiError />;
	}
	if (loading) {
		return <Loading />;
	}

	return (
		<>
			<div className="detailsContainer">
				<div className="trailerContainer">
					{trailerId ? (
						<iframe
							src={`https://www.youtube.com/embed/${trailerId}`}
							allowFullScreen
							className="trailer"
						/>
					) : (
						<div className="trailerLoader">
							<span className="loader"></span>
						</div>
					)}
				</div>
				<p className="detailsRating">
					{data.imdbRating}/10 <FaStar className="star" />
				</p>
				<div className="genreCont">
					{data.Genre.split(",").map((genre, ind) => (
						<p className="genre">{genre}</p>
					))}
				</div>
				<h1 className="detailsTitle">{data.Title}</h1>
				<p className="detailsDesc">{data.Plot}</p>
				<fieldset>
					<legend>OTHER INFORMATION</legend>
					<p className="detailsInfo">Released: {data.Released}</p>
					<p className="detailsInfo">Runtime: {data.Runtime}</p>
					<p className="detailsInfo">imdbID: {data.imdbID}</p>
					{data.totalSeasons ? (
						<p className="detailsInfo">Total Seasons: {data.totalSeasons}</p>
					) : (
						<p className="detailsInfo">BoxOffice: {data.BoxOffice}</p>
					)}
				</fieldset>
			</div>
			<div className="btnCont">
				<a className="detailsBtn" onClick={() => navigate(-1, {replace : true})}>
					Go Back
				</a>
				<a href={`https://m.imdb.com/title/${id}`} className="detailsBtn">
					Go To IMDB
				</a>
			</div>
		</>
	);
}

export default Details;
