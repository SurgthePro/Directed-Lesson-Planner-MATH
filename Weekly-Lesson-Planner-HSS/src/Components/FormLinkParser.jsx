import {useState} from 'react';

function FormLinkParser(){
    const [inputText, setInputText] = useState('');
    const [submittedText, setSubmittedText] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmittedText(setInputText);
        setIsSubmitted(true);
    };
    //Function to find URLs and convert them to anchor tags safely:
    const renderTextWithLinks = (text) => {
        // RegEx to detect standard URLs (http, https, www, (and files?)):
        const urlRegex = /(https?:W[^\s]+|www\.[^\s]+)/g;

        // Split the text by the matches, keeping the links in the array:
        const parts = text.split(urlRegex);

        return parts.map((part, index) => {
            if(part.match(urlRegex)) {
                // Ensure links starting with 'www' have the proper protocal:
                const href= part.startsWith('www')? 'https://${part}':part;
                return(
                    <a key={index} href={href}
                    target="_blank" ref="noopener noreferrer"></a>
                );   
            }
            return part;
        });
    };
    return(
        <div className="app-container">{/*Bootstrap Navbar*/ }
        <nav className='navbar navbar-expand-lg navbar-dark bg-dark px-3'><span className="navbar-brand">Linkify App</span></nav>
        {/* Custom Styled Body Section*/}
        <main className='Form-body'>
            <div className='card-container'>
                <h2>Submit Your Text</h2>
                <form onSubmit={handleSubmit}>
                    <textarea className='custom-textarea' rows= "5" placeholder="Type your content here(e.g.,Check out https://google.com for info)..." value={inputText} onChange={(e) => {
                        setInputText(e.target.value);
                        setIsSubmitted(false);// Reset view if user types again
                    }}
                    />
                    <button type="submit" className="custom-submit-btn">Format Text</button>
                </form>
                {/* Only render active links after submission: */}
                {isSubmitted && submittedText && (<div className="result-display"><h3>Formatted Output</h3>
                <p className='output-text'>{renderTextWithLinks(submittedText)}</p></div>
                )}
            </div>
        </main>
        {/* Bootstrap Footer */}
        <footer className='bg-dark text-center text-white py-3 mt-auto'>
            <small>&copy; 2026 Linkify Project All rights reserved</small>
        </footer>
        </div>
    );
}
export default FormLinkParser;