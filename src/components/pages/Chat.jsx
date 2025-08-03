import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Chat = ({ user}) => {
  const userId = user?.user_id;
    const userName = user?.user_name || 'Guest';

  const navigate = useNavigate();
  const BACKEND_URL = 'http://localhost:5000';

  // Load user data safely from localStorage
  useEffect(() => {
  if (!user?.user_id) {
    alert("Please log in to access chat.");
    navigate('/');
  }
}, [user]);


  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your DocChat AI assistant. Please log in and upload a document to get started.",
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [conversations, setConversations] = useState([]);
  const [currentConversationId, setCurrentConversationId] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isProcessingFile, setIsProcessingFile] = useState(false);
  const [isSendingMessage, setIsSendingMessage] = useState(false);

  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);


  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Scroll to the bottom whenever messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Fetch chat history when the component mounts
useEffect(() => {
  if (userId) {
    fetchChatHistory();
  }
}, [userId]);


  const fetchChatHistory = async () => {
    const fetchChatHistory = async () => {
  if (!userId) {
    alert("Please log in...");
    return;
  }

      setMessages([
        {
          id: 1,
          text: "Hello! I'm your DocChat AI assistant. Please log in to load or start a new conversation.",
          sender: "ai",
          timestamp: new Date(),
        },
      ]);
      return;
    }


    try {
      const response = await fetch(`${BACKEND_URL}/history`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: userId }),
      });

      const data = await response.json();

      if (response.ok) {
        let messageIdCounter = 1;

        const loadedMessages = data.history.flatMap((chat) => {
          const queryTimestamp = new Date(chat.query_timestamp);
          const responseTimestamp = new Date(chat.response_timestamp);

          const userMessage = {
            id: messageIdCounter++,
            text: chat.query,
            sender: "user",
            timestamp: queryTimestamp,
          };

          const aiMessage = {
            id: messageIdCounter++,
            text: chat.response,
            sender: "ai",
            timestamp: responseTimestamp,
          };

          return [userMessage, aiMessage];
        }).sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());

        setMessages([
          {
            id: 0,
            text: "Hello! I'm your DocChat AI assistant. Here's your past conversation:",
            sender: "ai",
            timestamp: new Date(),
          },
          ...loadedMessages,
        ]);
      } else {
        console.error("Failed to fetch history:", data.error);
        setMessages((prev) => [
          ...prev,
          {
            id: prev.length + 1,
            text: `Error fetching history: ${data.error}`,
            sender: "system",
            timestamp: new Date(),
          },
        ]);
      }
    } catch (error) {
      console.error("Network error fetching history:", error);
      setMessages((prev) => [
        ...prev,
        {
          id: prev.length + 1,
          text: `Network error fetching history. Error: ${error.message}`,
          sender: "system",
          timestamp: new Date(),
        },
      ]);
    }
  };
  
  const handleSendMessage = async (e) => {
    e.preventDefault();
    const trimmedMessage = inputMessage.trim();
    
    // Check for valid input and state
    if (!trimmedMessage || isSendingMessage || isProcessingFile || !uploadedFile) {
      return;
    }

    if (!userId) {
  alert("Please log in...");
  return;
}
  


    const userMessage = {
      id: Date.now(),
      text: trimmedMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsSendingMessage(true);
    setIsTyping(true);

    try {
      const response = await fetch(`${BACKEND_URL}/ask`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query: trimmedMessage, user_id: userId }),
      });

      if (response.ok) {
        const data = await response.json();
        const aiMessage = {
          id: Date.now() + 1,
          text: data.answer,
          sender: 'ai',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, aiMessage]);
      } else {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to get response from AI.');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = {
        id: Date.now() + 1,
        text: `Sorry, I encountered an error: ${error.message}. Please try again.`,
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsSendingMessage(false);
      setIsTyping(false);
    }
  };

  const handleFileUpload = async (event) => {
  const file = event.target.files[0];
  if (!file) return;

  if (file.type !== 'application/pdf') {
    alert('Please upload a PDF file only.');
    return;
  }

  if (!userId) {
    alert("Please log in...");
    return;
  }

  setIsProcessingFile(true);
  setIsTyping(true);

  const uploadMessage = {
    id: Date.now(),
    text: `📄 Uploading and processing: ${file.name}...`,
    sender: 'system',
    timestamp: new Date()
  };
  setMessages(prev => [...prev, uploadMessage]);

  const formData = new FormData();
  formData.append('pdf', file);
  formData.append('user_id', userId);

  try {
    const response = await fetch(`${BACKEND_URL}/upload_pdf`, {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();

    if (response.ok) {
      // ✅ Set the uploaded file
      setUploadedFile(file);

      // ✅ Create a conversation with filename as title
      const filenameWithoutExtension = file.name.replace(/\.[^/.]+$/, "");
      const newConversation = {
        id: Date.now(),
        title: filenameWithoutExtension,
        lastMessage: '',
        timestamp: new Date()
      };
      setConversations(prev => [newConversation, ...prev]);
      setCurrentConversationId(newConversation.id);

      // ✅ Inform user
      const processedMessage = {
        id: Date.now() + 1,
        text: `✅ Document "${file.name}" processed successfully! You can now ask questions about it.`,
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, processedMessage]);
    } else {
      throw new Error(data.error || 'Upload failed.');
    }
  } catch (error) {
    console.error('Error uploading file:', error);
    const errorMessage = {
      id: Date.now() + 1,
      text: `❌ Failed to upload file. Error: ${error.message}`,
      sender: 'ai',
      timestamp: new Date()
    };
    setMessages(prev => [...prev, errorMessage]);
    setUploadedFile(null); // Remove only if it failed
  } finally {
    setIsProcessingFile(false);
    setIsTyping(false);
  }
};


  const startNewChat = () => {
    const newConversation = {
      id: Date.now(),
      title: 'New Chat',
      lastMessage: '',
      timestamp: new Date()
    };
    setConversations(prev => [newConversation, ...prev]);
    setCurrentConversationId(newConversation.id);
    setMessages([{
      id: 1,
      text: "Hello! I'm your DocChat AI assistant. Upload a document and I'll help you analyze it and answer questions about its content.",
      sender: 'ai',
      timestamp: new Date()
    }]);
    setUploadedFile(null);
  };

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate('/');
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };
  
  return (
    <div className="d-flex vh-100 bg-light">
      {/* Sidebar */}
      <div className={`bg-dark text-white transition-all ${sidebarOpen ? 'col-md-3 col-lg-2' : ''} ${sidebarOpen ? 'd-block' : 'd-none d-md-block'}`} 
           style={{ minWidth: sidebarOpen ? '250px' : '0', maxWidth: sidebarOpen ? '300px' : '0', transition: 'all 0.3s ease' }}>
        <div className="p-3 h-100 d-flex flex-column">
          {/* New Chat Button */}
          <button 
            className="btn btn-outline-light mb-3 d-flex align-items-center justify-content-center"
            onClick={startNewChat}
          >
            <i className="bi bi-plus me-2"></i>
            New chat
          </button>

          {/* Chat History */}
          <div className="flex-grow-1 overflow-auto">
            <h6 className="text-muted mb-2">Recent chats</h6>
            {conversations.map(conv => (
              <div 
                key={conv.id}
                className={`p-2 mb-1 rounded cursor-pointer hover-bg-secondary ${currentConversationId === conv.id ? 'bg-secondary' : ''}`}
                onClick={() => setCurrentConversationId(conv.id)}
                style={{ cursor: 'pointer' }}
              >
                <div className="small fw-bold text-truncate">{conv.title}</div>
                <div className="text-muted small text-truncate">{conv.lastMessage}</div>
              </div>
            ))}
          </div>

          {/* User Info & Logout */}
          <div className="border-top pt-3 mt-3">
            <div className="d-flex align-items-center justify-content-between">
              <div className="d-flex align-items-center">
                <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center me-2" 
                     style={{ width: '32px', height: '32px' }}>
                  <i className="bi bi-person-fill text-white"></i>
                </div>
                <span className="small">{userName}</span>
              </div>
              <button className="btn btn-sm btn-outline-danger" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-grow-1 d-flex flex-column">
        {/* Header */}
        <div className="bg-white border-bottom p-3 d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center">
            <button 
              className="btn btn-outline-secondary me-3 d-md-none"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <i className="bi bi-list"></i>
            </button>
            <h5 className="mb-0">DocChat AI</h5>
          </div>
          
          {/* File Upload */}
          <div className="d-flex align-items-center">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept=".pdf"
              className="d-none"
            />
            <button 
              className="btn btn-outline-primary me-2"
              onClick={() => fileInputRef.current?.click()}
              disabled={isProcessingFile}
            >
              <i className="bi bi-paperclip me-1"></i>
              {isProcessingFile ? 'Processing...' : 'Upload PDF'}
            </button>
            
            {uploadedFile && (
              <span className="badge bg-success">
                <i className="bi bi-file-earmark-pdf me-1"></i>
                {uploadedFile.name}
              </span>
            )}
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-grow-1 overflow-auto p-3" style={{ maxHeight: 'calc(100vh - 200px)' }}>
          <div className="container-fluid">
            {messages.map((message) => (
              <div key={message.id} className={`row mb-4 ${message.sender === 'user' ? 'justify-content-end' : 'justify-content-start'}`}>
                <div className={`col-12 col-md-8 col-lg-6 ${message.sender === 'user' ? 'text-end' : ''}`}>
                  <div className="d-flex align-items-start">
                    {message.sender !== 'user' && (
                      <div className="bg-success rounded-circle d-flex align-items-center justify-content-center me-3 flex-shrink-0" 
                           style={{ width: '32px', height: '32px' }}>
                        <i className="bi bi-robot text-white"></i>
                      </div>
                    )}
                    
                    <div className="flex-grow-1">
                      <div className={`p-3 rounded-3 ${message.sender === 'user' ? 'bg-primary text-white ms-auto' : 'bg-white border'}`} style={{ maxWidth: '100%' }}>
                        <div className="mb-1">{message.text}</div>
                        <div className={`small ${message.sender === 'user' ? 'text-light' : 'text-muted'}`}>
                          {formatTime(message.timestamp)}
                        </div>
                      </div>
                  </div>

                    {message.sender === 'user' && (
                      <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center ms-3 flex-shrink-0" 
                           style={{ width: '32px', height: '32px' }}>
                        <i className="bi bi-person-fill text-white"></i>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {(isTyping || isProcessingFile || isSendingMessage) && (
              <div className="row mb-4 justify-content-start">
                <div className="col-12 col-md-8 col-lg-6">
                  <div className="d-flex align-items-start">
                    <div className="bg-success rounded-circle d-flex align-items-center justify-content-center me-3 flex-shrink-0" 
                         style={{ width: '32px', height: '32px' }}>
                      <i className="bi bi-robot text-white"></i>
                    </div>
                    <div className="bg-white border p-3 rounded-3">
                      <div className="typing-indicator">
                        <span></span>
                        <span></span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div className="bg-white border-top p-3">
          <div className="container-fluid">
            <form onSubmit={handleSendMessage} className="row g-2">
              <div className="col">
                <div className="input-group">
                  <input
                    type="text"
                    className="form-control border-0 shadow-sm"
                    placeholder={uploadedFile ? "Ask a question about your document..." : "Please upload a PDF document first..."}
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    disabled={isSendingMessage || isProcessingFile || !uploadedFile}
                    style={{ 
                      borderRadius: '25px',
                      paddingLeft: '20px',
                      paddingRight: '50px',
                      minHeight: '50px'
                    }}
                  />
                  <button
                    type="submit"
                    className="btn btn-primary position-absolute end-0 top-50 translate-middle-y me-2"
                    disabled={!inputMessage.trim() || isSendingMessage || isProcessingFile || !uploadedFile}
                    style={{
                      borderRadius: '50%',
                      width: '40px',
                      height: '40px',
                      border: 'none',
                      zIndex: 10
                    }}
                  >
                    {isSendingMessage ? (
                      <div className="spinner-border spinner-border-sm" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                    ) : (
                      <i className="bi bi-send-fill"></i>
                    )}
                  </button>
                </div>
              </div>
            </form>
            
            {!uploadedFile && (
              <div className="text-center mt-2">
                <small className="text-muted">
                  <i className="bi bi-info-circle me-1"></i>
                  Upload a PDF document to start asking questions
                </small>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Custom CSS for typing indicator and hover effects */}
      <style jsx>{`
        .typing-indicator {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        
        .typing-indicator span {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: #6c757d;
          animation: typing 1.4s infinite ease-in-out;
        }
        
        .typing-indicator span:nth-child(1) {
          animation-delay: -0.32s;
        }
        
        .typing-indicator span:nth-child(2) {
          animation-delay: -0.16s;
        }
        
        @keyframes typing {
          0%, 80%, 100% {
            transform: scale(0.8);
            opacity: 0.5;
          }
          40% {
            transform: scale(1);
            opacity: 1;
          }
        }
        
        .hover-bg-secondary:hover {
          background-color: rgba(108, 117, 125, 0.2) !important;
        }
        
        .transition-all {
          transition: all 0.3s ease;
        }
        
        @media (max-width: 768px) {
          .col-md-3 {
            position: fixed;
            top: 0;
            left: 0;
            height: 100vh;
            z-index: 1050;
            width: 250px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Chat;