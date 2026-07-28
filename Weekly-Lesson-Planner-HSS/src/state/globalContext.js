import { createContext } from 'react';

//GobalContext defines context structure; here, we are creating a Context (a JS file bc no html is needed here to return) for Global State.
const GlobalContext = createContext({
    user: {} //Default user is an empty object, can store  whatever is needed, such as user info like firstName (not the value), email (not the value), functions (just the definition--not the values), arrrays, etc. So, we always create an JS object here. Here, the shared data is merely defined. There's a lot of hidden logic behind the scenes.  We can include here multiple types of data and/or multple data of the same type--you would just list them all here--one for each row.  Think of the state variable you are listing here as the stateVariableName: and the type of data. Examples: stateVariableName: {for stateVariables}, products: [for an array], addProductToCart: (functionParameter(s)) =>{}
    // user: value
})
export default GlobalContext;