import "../css/App.css";
import Header from "./Header.jsx";
import SearchBar from "./SearchBar.jsx";
import MovieList from "./MovieList.jsx";
import ApiError from "./ApiError.jsx";
import Loading from "./Loading.jsx";
import { useEffect, useState } from "react";

function App() {
	const [data, setData] = useState([]);
	const [error, setError] = useState(false);
	const [loading, setLoading] = useState(true);
	const [openFav, setOpenFav] = useState(false);
	const [search, setSearch] = useState("");
	const [filtered, setFiltered] = useState([]);
	const [fav, setFav] = useState(
		JSON.parse(localStorage.getItem("favMovie")) || []
	);

	async function fetchMovies() {
		try {
			if (!openFav) {
				const res = await fetch(
					`https://www.omdbapi.com/?s=${search || "spider man"}&apikey=68d3f685`
				);
				if (!res.ok) {
					throw new Error("something went wrong");
				}
				const result = await res.json();
				setData(result.Search || []);
			} else {
			  setFiltered(
							fav.filter(mv =>
								mv.Title.toLowerCase().includes(search.toLowerCase())
							) || []
						)
					
			}
		} catch (err) {
			return setError(true);
		} finally {
			setLoading(false);
		}
	}

	useEffect(() => {
		fetchMovies();
	}, []);

	useEffect(() => {
		setSearch("");
	}, [openFav]);

	useEffect(() => {
		localStorage.setItem("favMovie", JSON.stringify(fav));
	}, [fav]);

	useEffect(() => {
		const timer = setTimeout(() => {
			if (search) {
				fetchMovies();
			}
		}, 500);

		return () => clearTimeout(timer);
	}, [search]);

	if (error) {
		return <ApiError />;
	}
	if (loading) {
		return <Loading />;
	}

	return (
		<div className="App">
			<Header open={openFav} setOpen={setOpenFav} />
			<SearchBar search={search} setSearch={setSearch} />
			{openFav ? (
				<MovieList
					data={search ? filtered : fav}
					setFav={setFav}
					openFav={openFav}
				/>
			) : (
				<MovieList data={data} setFav={setFav} openFav={openFav} />
			)}
		</div>
	);
}

export default App;
