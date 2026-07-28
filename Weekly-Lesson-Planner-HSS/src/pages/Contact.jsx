import "./Contact.css";
import {useState} from 'react'; //usestate is a React hook that allows functional components to do two things: hold and update a state variable value---regular variable can only hold values--they don't render changes quickly/efficiently on the UI.

function Contact() //Here we have an outer function with two inner functions. But when or where is this function invoked? It's called when the page is initially loaded or when one of its buttons is clicked.
{
    // const [state(it stores or is the initial or current value), setState(the function that changes the value)] = useState(initialValue);
    const [isEmailVisible, setIsEmailVisible] = useState(false); // isEmailVisible is a state variable, it is set to false. */}

    function showEmail()  // This function is called by the corresponding button. */}
    {
        setIsEmailVisible(true); // Here, the state variable is set/changed to true by that setState function. */}
    }
    function hideEmail()
    {
        setIsEmailVisible(false); //Here again, the setState function is called.
    }

    return(
            <div className= "bg-secondary text-white fs-4">
                <h1>Our mission is to make your task easier at instructional planning.</h1>
                <h3>Email: gourmetproduce@gmail.com</h3>
                
                {
                    isEmailVisible == true
                    ?<p className="fs-4 text-black">sgonzalez@sdgku.edu</p> //If it's true, show email.
                    : <p>Click the button below to see my email.</p>  //If it's false, show this instead.
                }
                <button className='btn btn-dark' onClick={showEmail}>Show my email</button> {/* This button calls the showEmail function when it's clicked. */}
                <button className="btn btn-dark" onClick={hideEmail}>Hide my email</button>
            </div>
    )
}
export default Contact;