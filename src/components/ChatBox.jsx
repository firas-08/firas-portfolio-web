import React, { useState, useRef, useEffect } from 'react';
import ChatMessage from './ChatMessage';
import InputBox from './InputBox';

function ChatBox({ showChatbot }) {
    const [messages, setMessages] = useState([]);
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useEffect(() => {
        if (showChatbot && messages.length === 0) {
            setTimeout(() => {
                setMessages([{
                    sender: 'bot',
                    text: 'Bonjour ! 👋 Je suis l\'assistant IA de Firas. Posez-moi vos questions sur son parcours ou ses projets !'
                }]);
            }, 500);
        }
    }, [showChatbot, messages.length]);

    const sendMessage = async (message) => {
        const userMessage = { sender: 'user', text: message };
        setMessages(prev => [...prev, userMessage]);
        setIsTyping(true);

        try {
            // CORRECTION 1 : Ajout de "/chat" à la fin de l'URL
            // C'est l'endpoint défini dans ton fichier chatbot.py (@app.post("/chat"))
            const response = await fetch('https://fyrass-firas-chatbot-api.hf.space/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message }), // En Python on attend request.message, c'est bon
            });

            if (!response.ok) {
                throw new Error("Erreur serveur");
            }

            const data = await response.json();
            
            // CORRECTION 2 : data.response au lieu de data.reply
            // Ton API Python renvoie return {"response": response_text}
            const botMessage = { sender: 'bot', text: data.response };
            
            setMessages(prev => [...prev, botMessage]);
        } catch (error) {
            console.error(error);
            const errorMessage = { 
                sender: 'bot', 
                text: 'Désolé, le serveur est en train de se réveiller (Cold Start). Réessayez dans 1 minute ! ⏳' 
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <div className="chat-box">
            <div className="chat-header">
                <div className="header-avatar">🤖</div>
                <div className="header-info">
                    <h3>Firas AI Assistant</h3>
                    <span className="status">
                        <span className="status-dot"></span>
                        En ligne
                    </span>
                </div>
            </div>
            <div className="messages">
                {messages.map((msg, index) => (
                    <ChatMessage key={index} sender={msg.sender} text={msg.text} />
                ))}
                
                {isTyping && (
                    <div className="chat-message bot">
                        <div className="message-avatar">🤖</div>
                        <div className="message-content">
                            <div className="typing-indicator">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                            {/* Petit message pour faire patienter l'utilisateur pendant le Cold Start */}
                            <small style={{display: 'block', marginTop: '5px', fontSize: '10px', color: '#888'}}>
                                L'IA réfléchit... (Peut prendre 1 min au démarrage)
                            </small>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>
            <InputBox onSend={sendMessage} />
        </div>
    );
}

export default ChatBox;