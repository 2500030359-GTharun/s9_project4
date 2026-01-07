import { Link, useLocation } from "react-router-dom";
function Home() {
  const location = useLocation();


  return (
    <>
    
       <div className="head">
                <Link to="/" state={{ course: "ECE"}}>Main</Link>
                <Link to="/home" state={{ course: "EEE"}}>Home</Link>
                <Link to="/about" state={{ course: "BBA"}}>About</Link>
                <Link to="/contact" state={{ course: "CSE"}}>Contact</Link>
                <br></br>
                <h1>This is the about page u know!!!!</h1>
                <p>Im belongs to --- {location.state?.course}</p>
                <input
        type="text"
        placeholder="Enter something here..."
        
/>
            </div>

    </>
  )
}

export default Home