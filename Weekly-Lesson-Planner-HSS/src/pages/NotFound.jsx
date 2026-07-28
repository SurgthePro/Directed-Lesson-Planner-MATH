//Note: This page is needed for any pages that the user is searching for at the end of the URL that don't actually exist.
import {Link } from 'react-router-dom'; // This is needed for the Link element to work- technically Link is a component from react-router-dom.
function NotFound() //PascalCase is used /* This function is called when the appropriate content (path) is entered on the URL window--see the App.jsx file. */
{
    return(
        <div> {/* There always needs to be one parent element with everything else as children in a React Component return statement.*/}
            <h1>404 - Not Found</h1> {/* HTTP status code */}
            <p>Ooops! The page you're looking for doesn't exist.</p>

            <Link to={"/"} className='btn btn-dark'>Go Home</Link> {/* Note: Anchor tags are used only for external page, but here we are using Link React elements for internal pages.*/}
        </div>
    )
}
export default NotFound;