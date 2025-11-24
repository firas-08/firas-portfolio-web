import React from 'react';

function ChatMessage({ sender, text }) {
    return (
        <div className={`chat-message ${sender}`}>
            <div className="message-avatar">
                {sender === 'user' ? '👤' : '🤖'}
            </div>
            <div className="message-content">
                <div className="message-bubble">
                    {text}
                </div>
                <div className="message-time">
                    {new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                </div>
            </div>
        </div>
    );
}

export default ChatMessage;
