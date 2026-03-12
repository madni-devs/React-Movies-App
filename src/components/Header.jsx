import "../css/Header.css";
import { FaHeart } from "react-icons/fa";
import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

function Header({ fav }) {
	const location = useLocation();
	const isFavPage = location.pathname === "/favourite";

	return (
		<header className="spaceBetween">
			<p className="heading">MoviesApp</p>
			<NavLink to={isFavPage ? "/" : "/favourite"}>
				<div className="heart-wrapper" >
				<FaHeart size={25} className={isFavPage ? "heart active" : "heart"} />
				{fav.length > 0 && <span className="badge">{fav.length}</span>}
			</div></NavLink>
		</header>
	);
}

export default Header;
