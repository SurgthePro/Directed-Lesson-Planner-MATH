import { useState} from 'react';
import GlobalContext from './globalContext';
//The following is a functional component, but it isn't created as a functional component bc we are using an arrow function:
const GlobalProvider = (props) => {

    // const [state, setState] = useState(initialValue);
    // Below we are creating an object and setting its initial values--one of its properties is itself an object. Here's where we provide the values.
    const [user, setUser] = useState({
        id: 65, 
        firstName: 'Sergio', // your first name
        lastName: 'Gonzalez', // your last name
        company: "Here's the Plan!",
        email: 'sgonzalez@sdgku.edu', 
        avatar: 'https://images.unsplash.com/photo-1516924962500-2b4b3b99ea02?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8R3VpdGFyfGVufDB8fDB8fHww',
        address: {
            street: '123 Main St.',
            city: 'Los Angeles',
            state: 'CA',
            zip: '90022'
        }
    })
    //Here, we are not returning the data that's listed above--we are returning the global context that was imported, but we are exporting it as a component, and we are including access to this provider--a component from React:
    //Value is a property of the provider component--the definition of the data that was given in the globalContext component. We are specifying an object here--this is why we have an extra set of inner curly braces. The object is no longer empty. This is how we link the global context with the global provider.
    return(
        <GlobalContext.Provider value={{
            user //This replaces the following: user: user
        }}>
            {props.children} {/*Here we are rendering the router. So, here we will include all the files of the children, which are in the App.jsx parent file (wrapped in the BrowserRouter--that BrowserRouter is being passed here as "props", the BrowserRouter is considered children).*/}
        </GlobalContext.Provider>
    )
}
//Note: This GlobalProvider will be used in our App.jsx file, but we first need to import it there and export it from here.
export default GlobalProvider;