import { useEffect } from "react";

function LinkedIn() {

    useEffect(() => {
        window.location.replace("https://www.linkedin.com");
    }, []);

    return <h2>Redirecting to LinkedIn...</h2>;
}

export default LinkedIn;