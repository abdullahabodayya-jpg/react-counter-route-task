import { useEffect } from "react";

function Google() {

    useEffect(() => {
        window.location.replace("https://www.google.com");
    }, []);

    return <h2>Redirecting to Google...</h2>;
}

export default Google;