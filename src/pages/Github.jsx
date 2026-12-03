import { useEffect } from "react";

function Github() {

    useEffect(() => {
        window.location.replace("https://github.com");
    }, []);

    return <h2>Redirecting to GitHub...</h2>;
}

export default Github;