import { useNavigate } from 'react-router-dom';
import { useState } from 'react';


function Home() /* This function is called when the page that contains it is loaded. */
{
    const navigate = useNavigate();
    const [selectedValue, setSelectedValue] = useState('');

    const handleRedirect = (event) => {
        const selectedPath = event.target.value;
        if (selectedPath) {
            navigate(selectedPath);
            setSelectedValue("");
        }
    };
    return(

        <div>
            <div>
                {/*<h1>Home</h1> */}
                <p className="fs-2">Welcome to our online Weekly Lesson Planner for History/Social Studies:</p>
                <h2>Select Your Specific Subject Area Below</h2>
                <p>With this App you will have a total of 9 different forms to fill out if you wish.  It's not necessary for you to fill all of them out--you can only fill out those that are pertinent to your HSS subject, depending on your grade-level. Furthermore, on some forms, you may wish to only fill out what may be relevant to your class of students. In addition, if you wish to print your tables filled with your activity details, it would be best to use a printer that uses 11" by 17" paper.</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gaps: '10px'}}>
                <label htmlFor="navigation" style={{ border: '2px solid #007bff', backgroundColor: '#e7f3ff', padding: '6px 10px', borderRadius: '4px', fontWeight: 'bold'}}>Go To Specific Form Page:</label> {/*In the following code line, the name property value is important bc it indicates which table row will be selected to display form input.*/}
                    <select className="box-shadow" id="navigation" name="form-selection" onChange={handleRedirect} value={selectedValue} required> {/*Here, the name property is important and so is the value of the value property.*/}
                        <option value="" disabled>Select a Form Page</option>
                        <option value="/grapes" id="grapes" name="form-selection">G.R.A.P.E.S.</option>
                        <option value="/character-development" id="character-development"name="form-selection">Character Development</option>
                        <option value="/social-emotional-learning" id="social-emotional-learning"name="form-selection">Social Emotional Learning</option>
                        <option value="/health" id="health" name="form-selection">Health</option>
                        <option value="/arts" id="arts" name="form-selection">Arts</option>
                        <option value="/differentiated-instruction" id="differentiation-instruction"name="form-selection">Differentiated Instruction</option>
                        <option value="/assessments" id="assessments"name="form-selection">Assessments</option>
                        <option value="/materials" id="materials" name="form-selection">Materials</option>
                        <option value="/homework" id="homework" name="form-selection">Homework</option>
                </select>
            </div>
        </div>
    )
}
export default Home;