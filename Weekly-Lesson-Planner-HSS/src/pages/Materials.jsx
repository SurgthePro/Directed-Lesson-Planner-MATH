import { useState } from 'react';

import Linkify from 'linkify-react';

//import { ExportAsExcel, ExportAsPdf, CopyToClipboard, CopyTextToClipboard, PrintDocument, ExcelToJsonConverter, FileUpload} from 'react-export-table-to-excel';
const Materials = () => {
    /* Here we establish an array of objects as a setState variable (it's a State of an object array): */
    const [tableData, setTableData] = useState([
        { general_activity: 'Materials', specific_activity: 'pictures w/o words (for PA):', tgpages: "", focus: "", remindersroutines: "", bloomstaxlevel: '', directedlessonphase: '', notescomments: ""},
        { general_activity: 'Materials', specific_activity: 'pictures w/ words (Phonics):', tgpages: "", focus: "", remindersroutines: "", bloomstaxlevel: '', directedlessonphase: '', notescomments: ""},
        { general_activity: 'Materials', specific_activity: 'pocket-chart (phonics) to make syllables, words, sentences, paragraphs:', tgpages: "", focus: "", remindersroutines: "", bloomstaxlevel: '', directedlessonphase: '', notescomments: ""},
        { general_activity: 'Materials', specific_activity: 'board/easel:', tgpages: "", focus: "", remindersroutines: "", bloomstaxlevel: '', directedlessonphase: '', notescomments: ""},
        { general_activity: 'Materials', specific_activity: 'big-books, songs, poems, nursery rhymes:', tgpages: "", focus: "", remindersroutines: "", bloomstaxlevel: '', directedlessonphase: '', notescomments: ""},
        { general_activity: 'Materials', specific_activity: "unifix-cubes (phonemic awareness):", tgpages: "", focus: "", remindersroutines: "", bloomstaxlevel: '', directedlessonphase: '', notescomments: ""},
        { general_activity: 'Materials', specific_activity: 'letter-cards (phonics) to make words:', tgpages: "", focus: "", remindersroutines: "", bloomstaxlevel: '', directedlessonphase: '', notescomments: ""},
        { general_activity: 'Materials', specific_activity: 'sound/spelling cards-large (to post high on front wall):', tgpages: "", focus: "", remindersroutines: "", bloomstaxlevel: '', directedlessonphase: '', notescomments: ""},
        { general_activity: 'Materials', specific_activity: "sound/spelling cards-small (for phonics instruction):", tgpages: "", focus: "", remindersroutines: "", bloomstaxlevel: '', directedlessonphase: '', notescomments: ""},
        { general_activity: 'Materials', specific_activity: 'word cards:', tgpages: "", focus: "", remindersroutines: "", bloomstaxlevel: '', directedlessonphase: '', notescomments: ""},
        { general_activity: 'Materials', specific_activity: "HFW list:", tgpages: "", focus: "", remindersroutines: "", bloomstaxlevel: '', directedlessonphase: '', notescomments: ""},
        { general_activity: 'Materials', specific_activity: 'pre-decodable & decodables (small booklets for students):', tgpages: "", focus: "", remindersroutines: "", bloomstaxlevel: '', directedlessonphase: '', notescomments: ""}
    ]);
    //The following is a State of a single State object (eventhough one attribute does not essential change, but it's still part of the object):
    const  [formInput, setFormInput] = useState({
        targetRow: '', //Default to the first option
        general_activity: '',  //This object attribute essentially doesn't change/update.
        tgpages: "", focus: "", remindersroutines: "", bloomstaxlevel: 'knowledge', directedlessonphase: 'mini-lesson', notescomments: ""
    });
    //The following was added to enable link functionality:
    //const [inputText, setInputText] = useState('');
    const [submittedText, setSubmittedText] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);

    const [fileURL, setFileURL] = useState('');
    const fileUrl = '';
    const href = '';
    const index = '';
    //The following is the universal function used for all form data inputs:  
    const handleInputChange = (e) => {
        const {name, value } = e.target;
        setFormInput((prev) => ({ ...prev, [name]: value}));
    };
    //Handle local file uploads  by creating a temporary object URL:
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const url = URL.createObjectURL(file);
            setFileURL(url);
            console.log("I'm in the handleFileChange function.")
        }
    };

    const handleClear = (e) =>{
        e.preventDefault(); {/*Why is this method needed if the button-type is not submit-type?*/}
        setFormInput({targetRow: '', tgpages: '', focus: '', remindersroutines: '', bloomstaxlevel: '', directedlessonphase: '', notescomments: ''});
    };
    //The following function is used to clear a table to how you want it to appear after you clear it:
    const handleClearTable = (e) =>{
        e.preventDefault(); {/*Why is this method needed if the button-type is not submit-type?*/}
        setTableData([
        { general_activity: 'Materials', specific_activity: 'pictures w/o words (for PA):', tgpages: "", focus: "", remindersroutines: "", bloomstaxlevel: '', directedlessonphase: '', notescomments: ""},
        { general_activity: 'Materials', specific_activity: 'pictures w/ words (Phonics):', tgpages: "", focus: "", remindersroutines: "", bloomstaxlevel: '', directedlessonphase: '', notescomments: ""},
        { general_activity: 'Materials', specific_activity: 'pocket-chart (phonics) to make syllables, words, sentences, paragraphs:', tgpages: "", focus: "", remindersroutines: "", bloomstaxlevel: '', directedlessonphase: '', notescomments: ""},
        { general_activity: 'Materials', specific_activity: 'board/easel:', tgpages: "", focus: "", remindersroutines: "", bloomstaxlevel: '', directedlessonphase: '', notescomments: ""},
        { general_activity: 'Materials', specific_activity: 'big-books, songs, poems, nursery rhymes:', tgpages: "", focus: "", remindersroutines: "", bloomstaxlevel: '', directedlessonphase: '', notescomments: ""},
        { general_activity: 'Materials', specific_activity: "unifix-cubes (phonemic awareness):", tgpages: "", focus: "", remindersroutines: "", bloomstaxlevel: '', directedlessonphase: '', notescomments: ""},
        { general_activity: 'Materials', specific_activity: 'letter-cards (phonics) to make words:', tgpages: "", focus: "", remindersroutines: "", bloomstaxlevel: '', directedlessonphase: '', notescomments: ""},
        { general_activity: 'Materials', specific_activity: 'sound/spelling cards-large (to post high on front wall):', tgpages: "", focus: "", remindersroutines: "", bloomstaxlevel: '', directedlessonphase: '', notescomments: ""},
        { general_activity: 'Materials', specific_activity: "sound/spelling cards-small (for phonics instruction):", tgpages: "", focus: "", remindersroutines: "", bloomstaxlevel: '', directedlessonphase: '', notescomments: ""},
        { general_activity: 'Materials', specific_activity: 'word cards:', tgpages: "", focus: "", remindersroutines: "", bloomstaxlevel: '', directedlessonphase: '', notescomments: ""},
        { general_activity: 'Materials', specific_activity: "HFW list:", tgpages: "", focus: "", remindersroutines: "", bloomstaxlevel: '', directedlessonphase: '', notescomments: ""},
        { general_activity: 'Materials', specific_activity: 'pre-decodable & decodables (small booklets for students):', tgpages: "", focus: "", remindersroutines: "", bloomstaxlevel: '', directedlessonphase: '', notescomments: ""}
    ]);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setTableData((prevRows) => //This code updates the table data.
           prevRows.map((row) =>   //This code takes the "array" of the previous table data (which was empty) and loops through it with the row method.
            row.specific_activity === formInput.targetRow  //When the row with the specific_activity matching the form specific_activity entry, the following is added to that row.
              ? { ...row, tgpages: formInput.tgpages, focus: formInput.focus, remindersroutines: formInput.remindersroutines, bloomstaxlevel: formInput.bloomstaxlevel, directedlessonphase: formInput.directedlessonphase, notescomments: formInput.notescomments}
              : row
            )
        );
    };
    
    // The following code section was added for enabling link functionality:
    //Function to find URLs and convert them to anchor tags safely:
    const renderTextWithLinks = (text) => {
        // RegEx to detect standard URLs (http, https, www, (and files?)):
        const urlRegex = /(https?:W[^\s]+|www\.[^\s]+)/g;

        // Split the text by the matches, keeping the links in the array:
        const parts = text.split(urlRegex);

        return parts.map((part, index) => {
            if (part.match(urlRegex)) {
                // Ensure links starting with 'www' have the proper protocal:
                const href = part.startsWith('www') ? 'https://${part}' : part;
                return (
                    <a key={index} href={href}
                        target="_blank" ref="noopener noreferrer"></a>
                );
            }
            console.log("I'm in the object map method.");
            return parts;
        });
    };
    
    //The following JSX is returned to/in the UI (browser).  
    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif'}}>
            <div>
               <h1>HSS's Materials List</h1>
                <p className="fs-2">This is the HSS Materials List Form page for organizing all the details involving all the activities in History Social Studies. </p>
                <h2>General User Information</h2>
                <p>With this form you will have a total of twelve different specific types of materials to select and fill out if you wish.  It's not necessary for you to fill all of them out--you can only fill out those that are pertinent to your HSS class and curriculum. Furthermore, on some forms, you may wish to only fill out what may be relevant to your curriculum schedule and scope. In addition, if you wish to print your tables filled with your activity details, it would be best to use a printer that uses 11" by 17" paper.  All you need to do is copy and paste the detailed info you input into your form table on a word document, which you can then convert to a PDF file.</p> 
            </div>
            <form className='form-container9' onSubmit={handleSubmit} style={{marginBottom: '30px'}}> {/*onSubmit is the event listener and handleSubmit is the event-handler.*/}
                <h3>HSS Materials List Details Form</h3>
                <div className="form-control">
                <label>Specific Material Type:</label> {/*In the following code line, the name property value is important bc it indicates which table row will be selected to display form input.*/}
                <select className="box-shadow" name="targetRow" value={formInput.targetRow} onChange={handleInputChange} required> {/*Here, the name property is important and so is the value of the value property.*/}
                    <option value="" disabled>Select an Option</option>
                    <option value="pictures w/o words (for PA):">pictures w/o words (for Phonemic Awareness)</option>
                    <option value="pictures w/ words (Phonics):">pictures w/ words (Phonics)</option>
                    <option value="pocket-chart (phonics) to make syllables, words, sentences, paragraphs:">POCKET-CHART (phonics) to make syllables, words, sentences, paragraphs</option>
                    <option value="board/easel:">board/easel</option>
                    <option value="big-books, songs, poems, nursery rhymes:">big-books, songs, poems, nursery rhymes</option>
                    <option value="unifix-cubes (phonemic awareness):">unifix-cubes (phonemic awareness)</option>
                    <option value="letter-cards (phonics) to make words:">letter-cards (phonics) to make words</option>
                    <option value="sound/spelling cards-large (to post high on front wall):">sound/spelling cards-large (to post high on front wall)</option>
                    <option value="sound/spelling cards-small (for phonics instruction):">sound/spelling cards-small (for phonics instruction)</option>
                    <option value="word cards:">word cards</option>
                    <option value="HFW list:">HFW list</option>
                    <option value="pre-decodable & decodables (small booklets for students):">pre-decodable & decodables (small booklets for students)</option>
                    <option value="other materials:">Other Materials:</option>
                </select>
                </div>
                <br/><br/>
                {/* 
                <label>Name:</label>
                <input type="text" name="name" value={formInput.name} onChange={handleInputChange}/>
                 <br /><br />
                 */}
                <div className="form-control">
                    <label>TG/TE Pages:</label>
                <input className= "box-shadow" type="text" name="tgpages" value={formInput.tgpages} onChange={handleInputChange}/>
                </div>
                <br/><br/>
                <div className="form-control">
                <label htmlFor="focus">Focus Details:</label>
                <textarea className= "box-shadow" name="focus" value={formInput.focus} onChange={handleInputChange} rows={10} cols={100}/>
                </div>
                <br/><br/>
                <div className="form-control">
                <label htmlFor="reminders/routines">Reminders/Routines:</label>
                <textarea className= "box-shadow" name="remindersroutines" placeholder="You can place a hyperlink to a file here." value={formInput.remindersroutines} onChange={handleInputChange} rows={10} cols={100}/>
                </div>
                <br/><br/>
                <div>
                    <p>Bloom's Taxonomy Level for This Activity:</p>
                </div>
                <div className="form-control">
                <label htmlFor="bloomstaxlevel">Knowing:</label>   
                <input type="radio" id= "" name="bloomstaxlevel" value= 'knowledge' checked={formInput.bloomstaxlevel === 'knowledge'} onChange={handleInputChange}/>
                 <br/><br/>
                <label htmlFor="bloomstaxlevel">Understanding:</label>   
                <input type="radio" id= "" name="bloomstaxlevel" value= 'comprehension' checked={formInput.bloomstaxlevel === 'comprehension'} onChange={handleInputChange}/>
                 <br/><br/>
                 <label htmlFor="bloomstaxlevel">Analyzing:</label>   
                <input type="radio" id= "" name="bloomstaxlevel" value= 'analysis' checked={formInput.bloomstaxlevel === 'analysis'} onChange={handleInputChange}/>
                 <br/><br/>
                 <label htmlFor="bloomstaxlevel">Applying:</label>   
                <input type="radio" id= "" name="bloomstaxlevel" value= 'application' checked={formInput.bloomstaxlevel === 'application'} onChange={handleInputChange}/>
                 <br/><br/>
                 <label htmlFor="bloomstaxlevel">Creating:</label>   
                <input type="radio" id= "" name="bloomstaxlevel" value= 'creation' checked={formInput.bloomstaxlevel === 'creation'} onChange={handleInputChange}/>
                 <br/><br/>
                 <label htmlFor="bloomstaxlevel">Evaluating:</label>   
                <input type="radio" id= "" name="bloomstaxlevel" value= 'evaluation' checked={formInput.bloomstaxlevel === 'evaluation'} onChange={handleInputChange}/>
                 <br/><br/>
                </div>
                <div>
                    <p>Directed Lesson Phase:</p>
                </div>
                <div className="form-control">
                <label htmlFor="directedlessonphase">Mini-Lesson:</label>  {/*Note: Radio button input is coded differently than text input--especially the value property, in addition, a checked property is applied/included.*/}
                <input type="radio" name="directedlessonphase" value= 'mini-lesson' checked={formInput.directedlessonphase === 'mini-lesson'} onChange={handleInputChange}/>
                <br/><br/>
                <label htmlFor="directedlessonphase">Introduction:</label>
                <input type="radio" name="directedlessonphase" value="introduction" checked={formInput.directedlessonphase === 'introduction'} onChange={handleInputChange}/>
                <br/><br/>
                <label htmlFor="directedlessonphase">Main Presentation:</label>
                <input type="radio" name="directedlessonphase" value= 'main-presentation' checked={formInput.directedlessonphase === 'main-presentation'} onChange={handleInputChange}/>
                <br/><br/>
                <label htmlFor="directedlessonphase">Student Practice:</label>
                <input type="radio" name="directedlessonphase" value= 'student-practice' checked={formInput.directedlessonphase === 'student-practice'} onChange={handleInputChange}/>
                <br/><br/>
                <label htmlFor="directedlessonphase">Closure and Evaluation:</label>
                <input type="radio" name="directedlessonphase" value= 'closure-and-evaluation' checked={formInput.directedlessonphase === 'closure-and-evaluation'} onChange={handleInputChange}/>
                </div>
                <br/><br/>
                <div className="form-control">
                <label htmlFor="notescomments">Notes/Comments:</label>
                <textarea className= "box-shadow" name="notescomments"placeholder="Mon:  Tues:  Wed: Thurs:  Fri:" value={formInput.notescomments} onChange={handleInputChange} rows={10} cols={100}/>
                </div>
                <br/><br/>
                <div className="form-control">
                <button className="btn" type="submit">Assign to Row</button> {/* All submit-type button require an event handler funcion with an e.preventDafault() method.  But why doesn't this button have an event-listener and an event-handler here?  Bc it's the only submit button on this JSX file and because the event listener has been placed in the form element--as is required by best-practices.*/}
                <br/><br/>
                <button className="btn" type="button" onClick={handleClear}>Clear Form</button> {/* This is a button-type button*/}
                </div>
            </form>
             {/* Here's where there might be issues: */}
            {/* Only render active links after submission: */}
            {isSubmitted && submittedText && (<div className="result-display"><h3>Formatted Output</h3>
                <p className='output-text'>{renderTextWithLinks(submittedText)}</p></div>
            )}

            {/* If a file was selected, we override the href:*/}
            <div style={{ padding: '20px', fontFamily: 'sans-serif'}}>
                <h2>HSS Materials List</h2>
            </div>
          
            <table border="1" cellPadding="10" style={{width: '100%', textAlign: 'left'}}>
                <thead>
                    <tr>
                        <th>General Activity:</th>
                        <th>Specific Activity:</th>
                        <th>TG/TE Pages:</th>
                        <th>Focus Details:</th>
                        <th>Reminders/Routines Links:</th>
                        <th>Bloom's Tax Level:</th>
                        <th>Directed Lesson Phase:</th>
                        <th>Notes/Comments:</th>
                    </tr>
                </thead>
                <tbody>
                {/*Line: 177 This attribute is the unique identifier--equivalent to a table id.*/}
                {/*Line: 180 This is where the identifier is placed on the table field/column.*/}
                    {tableData.map((row) => (
                        <tr key={row.specific_activity}>
                            <td>{row.general_activity}</td>
                            <td><strong>{row.specific_activity}</strong></td>
                            <td>{row.tgpages}</td><td>{row.focus}</td>
                            <td>
                                <Linkify options={{ target:"_blank"}}>
                                    {row.remindersroutines}
                                </Linkify>                                
                            </td>
                            <td>{row.bloomstaxlevel}</td>
                            <td>{row.directedlessonphase}</td>
                            <td>{row.notescomments}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <button className="btn" type="button" onClick={handleClearTable}>Clear Table Data</button>
            {/* Below is where I'm having issues with this Project--rendering it on a table or excel spreadsheet: */}
            {/*<ExportAsExcel data={tableData} headers={["General Activities", "Specific Activities", "TE Pages", "Focus", "Routines/Reminders", "Blooms Taxonomy Level", "Directed-Lesson Phase", "Notes/Comments"]}>
                <button className='btn'>Export as Excel</button>
                </ExportAsExcel> */}
            
        </div>
    );
};
export default Materials;