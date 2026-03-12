import "../css/Loading.css";
import { createPortal } from "react-dom";

function Loading() {
	return createPortal(
		<div className="loadingDiv">
			<div className="loading"></div>
		</div>,
		document.getElementById("portal-root")
	);
}

export default Loading;
