import "../css/Header.css";
import { FaHeart } from "react-icons/fa";
import { useState, useRef } from "react";

function Header({ open, setOpen }) {
	const heartRef = useRef(null);

	function goToLikePage() {
		const curOpen = !open;
		setOpen(curOpen);
		if (curOpen) {
			heartRef.current.classList.add("likeBtn");
		} else {
			heartRef.current.classList.remove("likeBtn");
		  
		}
	}

	return (
		<header className="spaceBetween">
			<p className="heading">MoviesApp</p>
			<a className="favouritePageBtn" onClick={goToLikePage}>
				<FaHeart size={25} className="notLiked" ref={heartRef} />
			</a>
		</header>
	);
}

export default Header;
