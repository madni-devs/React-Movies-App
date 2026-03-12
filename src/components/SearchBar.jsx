import "../css/SearchBar.css";
import { HiSearch } from "react-icons/hi";

function SearchBar({ search, setSearch }) {
	return (
		<div className="searchDiv">
			<HiSearch className="searchIcon" />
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
