import "../css/App.css";
import MovieList from "./MovieList.jsx";
import MainLayout from "./MainLayout.jsx";
import Details from "./Details.jsx";
import ApiError from "./ApiError.jsx";
import Loading from "./Loading.jsx";
import useFetch from "../hooks/useFetch.jsx";
import useDebounce from "../hooks/useDebounce.js";
import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

function App() {
	const [search, setSearch] = useState("spider man");
	const debouncedSearch = useDebounce(search, 500);
	const [filtered, setFiltered] = useState([]);
	const [fav, setFav] = useState(
		JSON.parse(localStorage.getItem("favMovie")) || []
	);

	const location = useLocation();

	const isFavPage = location.pathname === "/favourite";

	const { data, error, loading } = useFetch(
		!isFavPage
			? `https://www.omdbapi.com/?s=${debouncedSearch}&apikey=68d3f685`
			: null
	);

	useEffect(() => {
		if (isFavPage) {
			setFiltered(
				fav.filter(mv => mv.Title.toLowerCase().includes(search.toLowerCase()))
			);
		}
	}, [search, fav, isFavPage]);

	useEffect(() => {
		localStorage.setItem("favMovie", JSON.stringify(fav));
	}, [fav]);

	useEffect(() => setSearch(""), [isFavPage]);

	if (error) {
		return <ApiError />;
	}
	if (loading) {
		return <Loading />;
	}

	return (
		<div className="App">
			<Routes>
				<Route
					element={
						<MainLayout fav={fav} search={search} setSearch={setSearch} />
					}
				>
					<Route
						path="/"
						element={
							<MovieList
								key={location.pathname}
								data={data?.Search || []}
								setFav={setFav}
							/>
						}
					/>
					<Route
						path="/favourite"
						element={
							<MovieList
								key={location.pathname}
								data={search ? filtered : fav}
								setFav={setFav}
							/>
						}
					/>
				</Route>
				<Route path="/details/:id" element={<Details />} />
			</Routes>
		</div>
	);
}

export default App;
