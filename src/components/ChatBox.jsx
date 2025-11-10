import React, { useEffect, useState } from 'react';
import { db } from '../firebase/config';
import { collection, addDoc, onSnapshot, query, orderBy, serverTimestamp, getDocs } from 'firebase/firestore';
import ChatInput from './ChatInput';
import MessageList from './MessageList';

const ChatBox = () => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [fetchMessage, setFetchMessage] = useState('');

    useEffect(() => {
        // Real-time listener - automatically fetches all previous messages
        // and listens for new ones in real-time (better than sockets!)
        const q = query(collection(db, 'messages'), orderBy('timestamp', 'asc'));
        
        const unsubscribe = onSnapshot(q, 
            (snapshot) => {
                const fetchedMessages = snapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));
                setMessages(fetchedMessages);
                setLoading(false);
            },
            (err) => {
                console.error("Error fetching messages:", err);
                setError(err.message);
                setLoading(false);
            }
        );

        return () => unsubscribe();
    }, []);

    const addMessage = async (message) => {
        try {
            await addDoc(collection(db, 'messages'), {
                text: message,
                timestamp: serverTimestamp(),
            });
        } catch (err) {
            console.error("Error sending message:", err);
            setError(err.message);
        }
    };

    const retrieveAllData = async () => {
        try {
            setFetchMessage('Fetching data...');
            const q = query(collection(db, 'messages'), orderBy('timestamp', 'asc'));
            const querySnapshot = await getDocs(q);
            
            const allMessages = querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            
            setMessages(allMessages);
            setFetchMessage(`✅ Retrieved ${allMessages.length} messages from database!`);
            
            // Clear the message after 3 seconds
            setTimeout(() => setFetchMessage(''), 3000);
        } catch (err) {
            console.error("Error retrieving data:", err);
            setFetchMessage(`❌ Error: ${err.message}`);
        }
    };

    if (loading) return <div className="chat-box">Loading messages...</div>;
    if (error) return <div className="chat-box">Error: {error}</div>;

    return (
        <div className="chat-box">
            <div style={{ marginBottom: '10px', textAlign: 'center' }}>
                <button 
                    onClick={retrieveAllData}
                    style={{
                        padding: '10px 20px',
                        backgroundColor: '#4CAF50',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer',
                        fontSize: '16px',
                        fontWeight: 'bold'
                    }}
                >
                    📥 Retrieve Data
                </button>
                {fetchMessage && (
                    <div style={{ marginTop: '10px', fontWeight: 'bold', color: fetchMessage.includes('✅') ? 'green' : 'red' }}>
                        {fetchMessage}
                    </div>
                )}
            </div>
            <MessageList messages={messages} />
            <ChatInput addMessage={addMessage} />
        </div>
    );
};

export default ChatBox;