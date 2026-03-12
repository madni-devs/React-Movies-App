import { useState, useEffect } from "react";

function useFetch(url) {
	const [data, setData] = useState({});
	const [error, setError] = useState(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		if (!url) return;

		async function fetchData() {
			try {
				const res = await fetch(url);
				if (!res.ok) {
					throw new Error("something went wrong");
				}
				const result = await res.json();
				setData(result || {});
			} catch (err) {
				setError(err);
			} finally {
				setLoading(false);
			}
		}
		fetchData();
	}, [url]);

	return { data, error, loading };
}

export default useFetch;
