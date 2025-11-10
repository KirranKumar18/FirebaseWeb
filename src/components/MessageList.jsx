import React from 'react';

const MessageList = ({ messages }) => {
    return (
        <div className="message-list" style={{ 
            maxHeight: '400px', 
            overflowY: 'auto', 
            padding: '10px',
            border: '1px solid #ccc',
            borderRadius: '5px',
            marginBottom: '10px'
        }}>
            {messages.length === 0 ? (
                <p style={{ textAlign: 'center', color: '#999' }}>No messages yet. Send one to get started!</p>
            ) : (
                messages.map((message) => (
                    <div key={message.id} className="message" style={{
                        padding: '10px',
                        marginBottom: '8px',
                        backgroundColor: '#f0f0f0',
                        borderRadius: '5px'
                    }}>
                        <span style={{ fontSize: '14px' }}>{message.text}</span>
                        {message.timestamp && (
                            <div style={{ fontSize: '10px', color: '#666', marginTop: '5px' }}>
                                {new Date(message.timestamp?.seconds * 1000).toLocaleString()}
                            </div>
                        )}
                    </div>
                ))
            )}
        </div>
    );
};

export default MessageList;