import React from 'react';
import { useNavigate } from 'react-router-dom';
import ChatInput from '../components/ChatInput';
import { db } from '../firebase/config';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const SendMessage = () => {
    const navigate = useNavigate();
    const [successMessage, setSuccessMessage] = React.useState('');

    const addMessage = async (message) => {
        try {
            await addDoc(collection(db, 'messages'), {
                text: message,
                timestamp: serverTimestamp(),
            });
            setSuccessMessage('✅ Message sent successfully!');
            setTimeout(() => setSuccessMessage(''), 3000);
        } catch (err) {
            console.error("Error sending message:", err);
            alert('Error sending message: ' + err.message);
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            <h1 style={{ textAlign: 'center', color: '#333' }}>Send Message to Database</h1>
            
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <button
                    onClick={() => navigate('/view-data')}
                    style={{
                        padding: '12px 24px',
                        backgroundColor: '#2196F3',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer',
                        fontSize: '16px',
                        fontWeight: 'bold'
                    }}
                >
                    � Retrieve Data
                </button>
            </div>

            {successMessage && (
                <div style={{ 
                    padding: '10px', 
                    backgroundColor: '#4CAF50', 
                    color: 'white', 
                    borderRadius: '5px',
                    textAlign: 'center',
                    marginBottom: '20px'
                }}>
                    {successMessage}
                </div>
            )}

            <div style={{
                backgroundColor: '#f9f9f9',
                padding: '30px',
                borderRadius: '10px',
                boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
            }}>
                <h2 style={{ marginBottom: '20px', color: '#555' }}>Type your message:</h2>
                <ChatInput addMessage={addMessage} />
            </div>
        </div>
    );
};

export default SendMessage;
