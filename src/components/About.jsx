
import { Link, useLocation } from "react-router-dom";

function About(){
    const location = useLocation();
    return(
        <>
        <div className="head">
                <Link to="/" state={{ course: "CSE"}}>Main</Link>
                <Link to="/home" state={{ course: "CSE"}}>Home</Link>
                <Link to="/about" state={{ course: "CSE"}}>About</Link>
                <Link to="/contact" state={{ course: "CSE"}}>Contact</Link>
                <br></br>
                <h1>This is the about page u know!!!!</h1>
                <p>Im belongs to --- {location.state?.course}</p>
                <input type="text" placeholder="text here"/>

            </div>
        </>
    )
}

export default About