import { Outlet } from "react-router-dom";
import Header from "./Header";
import SearchBar from "./SearchBar";

function MainLayout({ fav, search, setSearch }) {
	return (
		<>
			<Header fav={fav}/>
			<SearchBar search={search} setSearch={setSearch} />
			<Outlet />
		</>
	);
}

export default MainLayout;
