import React, { useContext } from 'react';
import './Main.css';
import { assets } from '../../assets/assets';
import { Context } from '../../context/Context';

const Main = () => {
    const { onSent, recentPrompt, showResult, loading, resultData, setInput, input } = useContext(Context);

    // Add this function for Enter key
    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            onSent();
        }
    };

    return (
        <div className='main'>
            <div className="nav">
                <p>Gemini</p>
                <img src={assets.user_icon} alt="user" />
            </div>
            <div className="main-container">
                {!showResult ? (
                    <>
                        <div className="greet">
                            <p><span>Hello, Dev.</span></p>
                            <p>How Can I Help You Today?</p>
                        </div>
                        <div className="cards">
                            <div className="card"><p>Hello this is me Muhammad Amjid</p><img src={assets.compass_icon} /></div>
                            <div className="card"><p>Hello this is me Muhammad Amjid khan</p><img src={assets.bulb_icon} /></div>
                            <div className="card"><p>Hello this is me Muhammad Amjid Developer</p><img src={assets.message_icon} /></div>
                            <div className="card"><p>Hello this is me Muhammad Amjid last</p><img src={assets.code_icon} /></div>
                        </div>
                    </>
                ) : (
                    <div className='result'>
                        <div className="result-title">
                            <img src={assets.user_icon} alt="" />
                            <p>{recentPrompt}</p>
                        </div>
                        <div className="result-data">
                            <img src={assets.gemini_icon} alt="" />
                            {loading ? <div className='loader'> <hr /><hr /><hr /> </div> 
                            : <p dangerouslySetInnerHTML={{ __html: resultData }}></p>}
                        </div>
                    </div>
                )}

                <div className="main-bottom">
                    <div className="search-bar">
                        <input 
                            onChange={(e) => setInput(e.target.value)} 
                            value={input} 
                            type='text' 
                            placeholder='Enter prompt Here!'
                            onKeyPress={handleKeyPress}  // ← Add this line
                        />
                        <div>
                            <img src={assets.gallery_icon} alt="" />
                            <img src={assets.mic_icon} alt="" />
                            {input ? <img onClick={() => onSent()}
                             src={assets.send_icon} alt="" /> : null}
                        </div>
                    </div>
                    <p className="bottom-info">
                        An intelligent conversational assistant developed by Muhammad Amjid.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Main;