import { useState } from 'react'

import Footer from "./components/Footer";  //Here, we are importing the jsx file to its parent file.
import Navbar from "./components/Navbar";  //Here, we are importing the jsx file to its parent file. 
 
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

import { BrowserRouter, Routes, Route } from 'react-router-dom'; //This helps us use routes instead of anchor tags, to make this feature more efficient. Note: There's a convention for placing imports in a certain order: 1) imports related to React 2) React third-party libraries or packages 3) React pages 4) React Components 5) Bootstrap & CSS
import GlobalProvider from './state/globalProvider';

import About from './pages/About';
import Contact from './pages/Contact';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import Profile from './pages/Profile';

import Grapes from './pages/Grapes';
import CharacterDevelopment from './pages/CharacterDevelopment';
import SocialEmotionalLearning from './pages/SocialEmotionalLearning';
import Health from './pages/Health';
import Arts from './pages/Arts';

import DifferentiatedInstruction from './pages/DifferentiatedInstruction';
import Assessments from './pages/Assessments';
import Homework from './pages/Homework';
import Materials from './pages/Materials';





function App() {
  
  return (
   
    <GlobalProvider> {/*This is the Global State wrapper/function/component--provides the global state.It serves as the parent element.*/}
      <BrowserRouter> {/* Note: This replaced the <div>html elememt</div> This serves as a wrapper item/tool. */}
        <div className= 'd-flex flex-column min-vh-100'>
          <Navbar /> {/*Note: Navbar is displayed on all UI pages (and so is the footer). In the Navbar page we will also be using Link instead of anchor tags. So, from now on, we will no longer be using anchor tags in our Navbar--only Links. */}
          <main className= "flex-grow-1"> {/* This BS styling pushes all that is above it and below it. */}
            <Routes> {/*Note: All the routes in between are the dynamic pages--all that is needed is that you type the paths at the end of the URL on the URL window at the top of the browser.  We use these instead of anchor tags. This way is more efficient--don't want full-page re-rendering/reloading:*/}
                
                <Route path='/about' element={<About/>}/> {/* Note: path is a parameter. The element specified is what will be rendered--the page that will be rendered.  In the Navbar component, the path is specified there also so that it can be displayed there as a button.*/}
                 {/* Note: All these routes should be placed in either alphabetical order from top to bottom or in the order that you prefer, such as placing the home page on top/first. */}       
                <Route path='/contact' element={<Contact/>}/> 
                <Route path='/' element={<Home/>}/> {/* This is what the user enters at the end of the URL window--it needs to match (be exactly like) what's on the NotFound.jsx page. "/" is customarily used for index/home pages and it's also placed in the Navbar Link there.*/}
                <Route path='*' element={<NotFound/>}/> {/* This is used for any page not found--a page that we have not included in our website/app. */}
                <Route path='/profile' element={<Profile/>}/>
                <Route path='/grapes' element={<Grapes/>}/>
                <Route path='/character-development' element={<CharacterDevelopment/>}/>
                <Route path='/social-emotional-learning' element={<SocialEmotionalLearning/>}/>
                <Route path='/health' element={<Health/>}/>
                <Route path='/arts' element={<Arts/>}/>
                <Route path='/differentiated-instruction' element={<DifferentiatedInstruction/>}/>
                <Route path='/assessments' element={<Assessments/>}/>
                <Route path='/homework' element={<Homework/>}/>
                <Route path='/materials' element={<Materials/>}/>

          
            </Routes>
          </main>
          <Footer/>  {/* Note: Since this footer is not in between "Routes," it will display on every page, and so will the navbar.*/}
        </div>
      </BrowserRouter>  
    </GlobalProvider>

  );
}

export default App
