// Imports:
import { useContext } from 'react';
import GlobalContext from '../state/globalContext.js'; //* Why are we importing this here? Bc we want to render the firstName from the global state in navbar, so that when the user clicks on the name displayed, it will open the profile page. The curly braces aren't required here bc we are exporting this as default global context--it was already created before. State should be held by the highest parent component in the stack that requires access to the state./*
import { Link } from 'react-router-dom'; //*We added this to the file. This will be used instead of anchor tags to improve rendering efficiency.  Link behaves like an anchor tag, but it's actually a component.*/}
import { IconUser } from '@tabler/icons-react'; //*This is installed in the cp terminal.
//import "./Navbar.css";

// Logic:
function Navbar()
{
  {/*Note: GlobalContext needs to be passed to the useContext hook function.*/}
  const user = useContext(GlobalContext).user; {/*Here, we also want to access the user.*/}
  console.log("User", user);

    return(  //*Here, we are returning the contents of a Navbar component.  Return statements are mandatory in React compoenents. */}
<nav className="navbar navbar-expand-lg bg-body-tertiary"> {/*Here, we would be styling the navbar in our own custom way.*/}
  <div className="container-fluid">
    <a className="navbar-brand" href="#" style={{ fontSize: '20px'}}>
      Specific Activity Detail Forms {/* This replaced the word: Navbar. Note that the order of the Navbar buttons on the Navbar from left to right is up to the developer, his client, or employer.*/}
    </a>
    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarSupportedContent"
      aria-controls="navbarSupportedContent"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
        {/* Note: Here, we removed this: <a className=nav-link active" aria-current="page" href= "#"> */}
          <Link className="nav-link active" to={"/"}>  {/* Here, we added this entire line of code--we are using Link instead of anchor tags. "to" is a property of Link and its value is a path--in App.jsx.*/}
            Home
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to={"/about"}> {/* Here, we only added: to="/about"> */}
          {/* Note: Here, we removed this: <a className=nav-link active" aria-current="page" href= "#"> Note: We would be able to replace # with about, but eventhough it works, it would not be an efficient rendering.*/}
            About {/* Here, we replaced this word and removed "Link" */}
          {/* Here, we removed: </a>*/}
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to={"/contact"}> {/* Here we made some changes also from the original cost previously there.*/}
            Contact
          </Link> {/* This replaced the closing anchor tag.*/}
        </li>
        {/* 
        <li className="nav-item">
          <Link className="nav-link" to={"/unit-activities"}>  Here we made some changes also from the original cost previously there.
            UnitActivities
          </Link>  This replaced the closing anchor tag.
        </li>
        <li className="nav-item">
          <Link className="nav-link" to={"/pa-activities"}>  Here we made some changes also from the original cost previously there.
            PAActivities
          </Link>  This replaced the closing anchor tag.
        </li>
        */}
        <li className="nav-item">
          <Link className="btn btn-primary" to={"/profile"}> {/* Here we made some changes also from the original cost previously there.*/}
            <IconUser stroke= {3} /> {user.company} 
          </Link> {/* This replaced the closing anchor tag.*/}
        </li>
      </ul>
    </div>
  </div>
</nav>

    )
}
//Export:
export default Navbar; //Default means we are sending everything inside of the Navbar component. We have no special configuration.  