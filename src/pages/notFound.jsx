import Navbar from "../components/Navbar";

function NotFound() {
    return (
        <div className="not-found">
            <Navbar />
            <h1>404 - Not Found</h1>
            <p>The page you are looking for does not exist.</p>
        </div>
    );
}

export default NotFound;