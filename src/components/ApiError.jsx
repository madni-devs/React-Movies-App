import "../css/ApiError.css";
import { PiWifiSlashBold } from "react-icons/pi";

function ApiError( ) {
	return (
		<div className="error">
			<PiWifiSlashBold className="errorIcon" />
			<h2 className="errorHeading">Something Went Wrong.</h2>
			<p className="errorParagraph">
				check your internet connection and try again.
			</p>
		</div>
	);
}

export default ApiError;
