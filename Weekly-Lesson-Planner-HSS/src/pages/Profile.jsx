import {useContext} from 'react';
import GlobalContext from '../state/globalContext';
function Profile()
{
    // const { user} = useContext(GlobalContext); Why is it only being used/applied here and in the Navbar component? Why is it not being imported where the provider is being applied? Bc here is where the state variable is being declared with a useContext Hook/function. Note that the values are not provided here. But this file/component has access to the global state variables/data. This is a component that needs access to the data.
    const user = useContext(GlobalContext).user;
    return(
        <div>
            <h1>Profile Page</h1>
            <h2>{user.company}</h2>
            <h3 className="text-secondary">{user.email}</h3>
            <img src={user.avatar} alt="avatar"></img>
            <h2>Shipping Address:</h2>
            <h3>{user.address.street}</h3>
            <h3>{user.address.city}</h3>
            <h3>{user.address.state}  {user.address.zip}</h3>
        </div>
    )
}
//We need to import this page to App.jsx.
//We also need to add this page to the routes div in App.jsx
export default Profile;