import React, { useState } from 'react';

function InputBox({ onSend }) {
    const [input, setInput] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (input.trim()) {
            onSend(input);
            setInput('');
        }
    };

    return (
        <form className="input-box" onSubmit={handleSubmit}>
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Posez votre question..."
                className="input-field"
            />
            <button type="submit" className="send-button">
                <span className="send-icon">→</span>
            </button>
        </form>
    );
}

export default InputBox;
