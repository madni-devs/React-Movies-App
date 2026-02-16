import "../css/SearchBar.css";

function SearchBar({ search, setSearch }) {
	return (
		<div className="searchDiv">
			<i className="fa-solid fa-search"></i>
			<input
				type="search"
				className="searchBar"
				placeholder="Search Movies..."
				value={search}
				onChange={e => setSearch(e.target.value)}
			/>
		</div>
	);
}

export default SearchBar;
