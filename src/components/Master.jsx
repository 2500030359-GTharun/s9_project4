import { Link, useLocation } from "react-router-dom";
import "./styles.css"

function Master() {
    const location = useLocation();
    return (
        <>
            <div className="head">
                <Link to="/"state={{ course: "ECE"}} >Main</Link>
                <Link to="/home" state={{ course: "EEE"}}>Home</Link>
                <Link to="/about" state={{ course: "BBA"}}>About</Link>
                <Link to="/Contact" state={{ course: "CSE"}}>Contact</Link>
                <br></br>
                <h1>This is the main page u know!!!!</h1>
                <p>Im belongs to --- {location.state?.course}</p>
                <input
        type="text"
        placeholder="Text here..."
        style={{
          marginTop: "10px",
          padding: "10px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          width: "250px",
          fontSize: "14px",
        }}
/>

            </div>
        </>
    )
}

export default Master