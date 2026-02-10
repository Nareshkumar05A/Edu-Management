import React, { useState } from 'react';
import '../student/Dashboard.css';

const InstructorMessages = () => {
  const [activeConversation, setActiveConversation] = useState(1);
  const [message, setMessage] = useState('');
  
  const conversations = [
    {
      id: 1,
      student: {
        name: 'John Doe',
        avatar: 'JD',
        course: 'Web Development Fundamentals',
        lastActive: '2 min ago'
      },
      messages: [
        { id: 1, sender: 'student', text: 'Hi Professor, I have a question about the assignment.', time: '10:30 AM' },
        { id: 2, sender: 'instructor', text: 'Sure John, what do you need help with?', time: '10:32 AM' },
        { id: 3, sender: 'student', text: 'I\'m stuck on implementing the REST API endpoints.', time: '10:33 AM' },
        { id: 4, sender: 'instructor', text: 'I can help you with that. Let me send you some resources.', time: '10:35 AM' }
      ],
      unread: false
    },
    {
      id: 2,
      student: {
        name: 'Jane Smith',
        avatar: 'JS',
        course: 'Advanced JavaScript',
        lastActive: '1 hour ago'
      },
      messages: [
        { id: 1, sender: 'student', text: 'When is the next quiz scheduled?', time: 'Yesterday' },
        { id: 2, sender: 'instructor', text: 'Next quiz is on Friday at 2 PM.', time: 'Yesterday' }
      ],
      unread: true
    },
    {
      id: 3,
      student: {
        name: 'Bob Johnson',
        avatar: 'BJ',
        course: 'React Masterclass',
        lastActive: '3 hours ago'
      },
      messages: [
        { id: 1, sender: 'student', text: 'Can I get an extension for the project?', time: '2 days ago' },
        { id: 2, sender: 'instructor', text: 'I can give you 2 extra days, please submit by Wednesday.', time: '2 days ago' }
      ],
      unread: false
    }
  ];

  const handleSendMessage = () => {
    if (message.trim()) {
      const currentConv = conversations.find(c => c.id === activeConversation);
      const newMessage = {
        id: currentConv.messages.length + 1,
        sender: 'instructor',
        text: message,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      // In real app, this would update the backend
      alert('Message sent!');
      setMessage('');
    }
  };

  const activeConv = conversations.find(c => c.id === activeConversation);

  return (
    <div className="dashboard-content">
      <div className="card-header">
        <div>
          <h1>Messages</h1>
          <p className="dashboard-subtitle">Communicate with your students</p>
        </div>
        <div className="message-actions">
          <button className="btn btn-primary">
            + New Message
          </button>
        </div>
      </div>

      <div className="messages-container">
        {/* Conversations List */}
        <div className="conversations-sidebar">
          <div className="conversations-header">
            <h3>Conversations</h3>
            <span className="badge">{conversations.length}</span>
          </div>
          
          <div className="conversations-list">
            {conversations.map(conv => (
              <div 
                key={conv.id}
                className={`conversation-item ${activeConversation === conv.id ? 'active' : ''} ${conv.unread ? 'unread' : ''}`}
                onClick={() => setActiveConversation(conv.id)}
              >
                <div className="conversation-avatar">
                  {conv.student.avatar}
                </div>
                <div className="conversation-info">
                  <div className="conversation-header">
                    <h4>{conv.student.name}</h4>
                    <span className="conversation-time">{conv.student.lastActive}</span>
                  </div>
                  <p className="conversation-preview">
                    {conv.messages[conv.messages.length - 1].text.substring(0, 40)}...
                  </p>
                  <span className="conversation-course">{conv.student.course}</span>
                </div>
                {conv.unread && <div className="unread-indicator"></div>}
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="chat-area">
          {activeConv && (
            <>
              <div className="chat-header">
                <div className="chat-partner">
                  <div className="partner-avatar">{activeConv.student.avatar}</div>
                  <div>
                    <h3>{activeConv.student.name}</h3>
                    <p>{activeConv.student.course}</p>
                  </div>
                </div>
                <div className="chat-actions">
                  <button className="btn-icon" title="Video Call">📹</button>
                  <button className="btn-icon" title="Call">📞</button>
                  <button className="btn-icon" title="More">⋮</button>
                </div>
              </div>

              <div className="messages-area">
                <div className="messages-list">
                  {activeConv.messages.map(msg => (
                    <div 
                      key={msg.id} 
                      className={`message-bubble ${msg.sender === 'instructor' ? 'sent' : 'received'}`}
                    >
                      <div className="message-content">
                        <p>{msg.text}</p>
                        <span className="message-time">{msg.time}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="message-input-area">
                  <div className="message-tools">
                    <button className="btn-icon" title="Attach file">📎</button>
                    <button className="btn-icon" title="Emoji">😊</button>
                    <button className="btn-icon" title="Format">A</button>
                  </div>
                  <textarea
                    className="message-input"
                    placeholder="Type your message here..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
                    rows="3"
                  />
                  <button 
                    className="btn btn-primary send-button"
                    onClick={handleSendMessage}
                    disabled={!message.trim()}
                  >
                    Send
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="card" style={{ marginTop: '40px' }}>
        <h3>Quick Message Templates</h3>
        <div className="templates-grid">
          <button 
            className="template-card"
            onClick={() => setMessage('Hi, I\'ll get back to you shortly with more details.')}
          >
            <span className="template-icon">⏰</span>
            <span className="template-text">Will reply shortly</span>
          </button>
          <button 
            className="template-card"
            onClick={() => setMessage('Please check the course materials for this information.')}
          >
            <span className="template-icon">📚</span>
            <span className="template-text">Check course materials</span>
          </button>
          <button 
            className="template-card"
            onClick={() => setMessage('Great question! Let me explain in more detail.')}
          >
            <span className="template-icon">💡</span>
            <span className="template-text">Great question</span>
          </button>
          <button 
            className="template-card"
            onClick={() => setMessage('I\'ve extended the deadline for you.')}
          >
            <span className="template-icon">📅</span>
            <span className="template-text">Deadline extension</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default InstructorMessages;