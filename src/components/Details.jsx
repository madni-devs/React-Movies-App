import "../css/Details.css";
import { createPortal } from "react-dom";

function Details({ data, onClose }) {
	return createPortal(
		<div className="detailsMain" onClick={onClose}>
			<div className="detailsDiv" onClick={e => e.stopPropagation()}>
				<button className="detailsClose" onClick={onClose}>
					<i className="fa-solid fa-x"></i>
				</button>
				<div className="detailsImage" >
				<img src={data.Poster} alt={data.Title}  />
				</div>
				<div className="detailsContentDiv">
					<h3 className="detailsContent">Title : {data.Title}</h3>
					<h3 className="detailsContent">Year : {data.Year}</h3>
					<h3 className="detailsContent">Type : {data.Type}</h3>
					<h3 className="detailsContent">imdbID : {data.imdbID}</h3>
				</div>
			</div>
		</div>,
		document.getElementById("portal-root")
	);
}

export default Details;
