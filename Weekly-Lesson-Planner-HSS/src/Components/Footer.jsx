import "./Footer.css";

function Footer() /* This function is called when the pages that contain it are loaded.*/
{
    return(
        <footer>
            <div className= "bg-primary text-white fs-4"> {/* Here, we could change our styling */}
                <h1>Thank YOU for using our product!</h1>
                <h2>Contact:</h2>
                <h3>Email: gourmetproduce@gmail.com</h3>
                <p>&copy; 2026</p>
            </div>
        </footer>
    )
}
export default Footer;