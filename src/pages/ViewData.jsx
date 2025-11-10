import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../firebase/config';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';

const ViewData = () => {
    const navigate = useNavigate();
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchAllData();
    }, []);

    const fetchAllData = async () => {
        try {
            setLoading(true);
            const q = query(collection(db, 'messages'), orderBy('timestamp', 'asc'));
            const querySnapshot = await getDocs(q);
            
            const allMessages = querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            
            setMessages(allMessages);
            setLoading(false);
        } catch (err) {
            console.error("Error retrieving data:", err);
            setError(err.message);
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div style={{ textAlign: 'center', padding: '50px' }}>
                <h2>Loading data from database...</h2>
            </div>
        );
    }

    if (error) {
        return (
            <div style={{ textAlign: 'center', padding: '50px', color: 'red' }}>
                <h2>Error: {error}</h2>
                <button onClick={() => navigate('/')} style={{ marginTop: '20px', padding: '10px 20px' }}>
                    Go Back
                </button>
            </div>
        );
    }

    return (
        <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <h1 style={{ color: '#333' }}>📊 Data in Database</h1>
                <button
                    onClick={() => navigate('/')}
                    style={{
                        padding: '12px 24px',
                        backgroundColor: '#4CAF50',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer',
                        fontSize: '16px',
                        fontWeight: 'bold'
                    }}
                >
                    ← Back to Send
                </button>
            </div>

            <div style={{ 
                backgroundColor: '#f0f0f0', 
                padding: '15px', 
                borderRadius: '5px',
                marginBottom: '20px',
                textAlign: 'center'
            }}>
                <strong>Total Messages: {messages.length}</strong>
            </div>

            {messages.length === 0 ? (
                <div style={{ 
                    textAlign: 'center', 
                    padding: '50px', 
                    backgroundColor: '#fff',
                    borderRadius: '10px',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
                }}>
                    <h2 style={{ color: '#999' }}>No messages in database yet!</h2>
                    <p>Go back and send some messages first.</p>
                </div>
            ) : (
                <div style={{ 
                    backgroundColor: '#fff',
                    borderRadius: '10px',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                    overflow: 'hidden'
                }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ backgroundColor: '#2196F3', color: 'white' }}>
                                <th style={{ padding: '15px', textAlign: 'left', width: '50px' }}>#</th>
                                <th style={{ padding: '15px', textAlign: 'left' }}>Message</th>
                                <th style={{ padding: '15px', textAlign: 'left', width: '200px' }}>Timestamp</th>
                                <th style={{ padding: '15px', textAlign: 'left', width: '150px' }}>Document ID</th>
                            </tr>
                        </thead>
                        <tbody>
                            {messages.map((message, index) => (
                                <tr key={message.id} style={{ 
                                    borderBottom: '1px solid #e0e0e0',
                                    backgroundColor: index % 2 === 0 ? '#fafafa' : '#fff'
                                }}>
                                    <td style={{ padding: '15px', fontWeight: 'bold', color: '#666' }}>
                                        {index + 1}
                                    </td>
                                    <td style={{ padding: '15px', fontSize: '15px' }}>
                                        {message.text}
                                    </td>
                                    <td style={{ padding: '15px', fontSize: '13px', color: '#666' }}>
                                        {message.timestamp 
                                            ? new Date(message.timestamp.seconds * 1000).toLocaleString()
                                            : 'N/A'
                                        }
                                    </td>
                                    <td style={{ padding: '15px', fontSize: '12px', color: '#999', fontFamily: 'monospace' }}>
                                        {message.id.substring(0, 8)}...
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            <div style={{ textAlign: 'center', marginTop: '30px' }}>
                <button
                    onClick={fetchAllData}
                    style={{
                        padding: '12px 24px',
                        backgroundColor: '#FF9800',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer',
                        fontSize: '16px',
                        fontWeight: 'bold'
                    }}
                >
                    🔄 Refresh Data
                </button>
            </div>
        </div>
    );
};

export default ViewData;
