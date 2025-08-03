import { useNavigate } from 'react-router-dom';
import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';

import 'bootstrap/dist/css/bootstrap.min.css';

const Hero = ({ user, setUser }) => { // ✅ Receive from props

  const [selectedFiles, setSelectedFiles] = useState([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [theme, setTheme] = useState('light');
  const [showPaymentModal, setShowPaymentModal] = useState(false); // New state for payment modal
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

const [showLogin, setShowLogin] = useState(false);
const [showSignup, setShowSignup] = useState(false);




  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const LoginForm = ({ onSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');

  const handleLogin = async (e) => {
  e.preventDefault();
  try {
    const res = await axios.post('http://localhost:5000/api/login', { email, password });
    const { user_id, user_name } = res.data;
    const userData = { user_id, user_name };
    localStorage.setItem('currentUser', JSON.stringify(userData));
    onSuccess(userData);
  } catch (err) {
    setMsg(err.response?.data?.message || 'Login failed.');
  }
};


  return (
    <form onSubmit={handleLogin}>
      {msg && <div className="alert alert-danger">{msg}</div>}
      <input className="form-control mb-2" type="email" placeholder="Email" required onChange={e => setEmail(e.target.value)} />
      <input className="form-control mb-2" type="password" placeholder="Password" required onChange={e => setPassword(e.target.value)} />
      <button className="btn btn-primary w-100">Login</button>
    </form>
  );
};

const RegisterForm = ({ onSuccess }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');

  const handleRegister = async (e) => {
  e.preventDefault();
  try {
    const res = await axios.post('http://localhost:5000/api/register', { fullName, email, password });
    const { user_id, user_name } = res.data;
    const userData = { user_id, user_name };
    localStorage.setItem('currentUser', JSON.stringify(userData));
    onSuccess(userData);
  } catch (err) {
    setMsg(err.response?.data?.message || 'Registration failed.');
  }
};


  return (
    <form onSubmit={handleRegister}>
      {msg && <div className="alert alert-danger">{msg}</div>}
      <input className="form-control mb-2" type="text" placeholder="Full Name" required onChange={e => setFullName(e.target.value)} />
      <input className="form-control mb-2" type="email" placeholder="Email" required onChange={e => setEmail(e.target.value)} />
      <input className="form-control mb-2" type="password" placeholder="Password" required onChange={e => setPassword(e.target.value)} />
      <button className="btn btn-success w-100">Sign Up</button>
    </form>
  );
};


  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    handleFileUpload(files);
  };

const handleFileSelect = (event) => {
  const files = Array.from(event.target.files);
  const supportedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];

  const validFiles = files.filter(file => supportedTypes.includes(file.type));

  if (validFiles.length === 0) {
    alert('❌ File type not supported. Please upload PDF, Word, or Text files.');
    return;
  }

  setSelectedFiles(validFiles);
  setIsUploading(true);

  // Simulate upload delay
  setTimeout(() => {
    setUploadSuccess(true);
    setIsUploading(false);
    navigate('/chat'); // ✅ Redirect after upload
  }, 1500);
};

  const handleFileUpload = (files) => {
    if (files.length > 0) {
      setIsUploading(true);
      setSelectedFiles(files);

      // Simulate upload process
      setTimeout(() => {
        setIsUploading(false);
        setUploadSuccess(true);
        setTimeout(() => {
          setUploadSuccess(false);
          setSelectedFiles([]);
        }, 3000);
      }, 2000);
    }
  };

  const handleOpenPaymentModal = () => {
    setShowPaymentModal(true);
  };

  const handleClosePaymentModal = () => {
    setShowPaymentModal(false);
  };

  const styles = {
    root: {
      '--primary-color': '#6366f1',
      '--secondary-color': '#8b5cf6',
      '--accent-color': '#06b6d4',
      '--success-color': '#10b981',
      '--warning-color': '#f59e0b',
      '--danger-color': '#ef4444',
      '--dark-bg': '#0f172a',
      '--dark-surface': '#1e293b',
      '--dark-border': '#334155',
      '--light-bg': '#ffffff',
      '--light-surface': '#f8fafc',
      '--light-border': '#e2e8f0',
      fontFamily: "'Inter', sans-serif",
      minHeight: '100vh',
      backgroundColor: theme === 'light' ? 'var(--light-bg)' : 'var(--dark-bg)',
      color: theme === 'light' ? '#1e293b' : '#f1f5f9',
      transition: 'all 0.3s ease'
    },
    navbar: {
      background: theme === 'light'
        ? 'rgba(255, 255, 255, 0.95)'
        : 'rgba(15, 23, 42, 0.95)',
      backdropFilter: 'blur(20px)',
      borderBottom: `1px solid ${theme === 'light' ? 'var(--light-border)' : 'var(--dark-border)'}`,
      padding: '1rem 0',
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      transition: 'all 0.3s ease'
    },
    navbarBrand: {
      fontWeight: 800,
      fontSize: '1.5rem',
      background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      textDecoration: 'none'
    },
    hero: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden',
      paddingTop: '100px'
    },
    heroOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1000 1000'><polygon fill='rgba(255,255,255,0.1)' points='0,1000 1000,0 1000,1000'/></svg>")`,
      backgroundSize: 'cover'
    },
    heroContent: {
      position: 'relative',
      zIndex: 2
    },
    heroTitle: {
      fontSize: 'clamp(2.5rem, 5vw, 4rem)',
      fontWeight: 800,
      marginBottom: '1.5rem',
      color: 'white',
      textShadow: '0 4px 20px rgba(0,0,0,0.3)',
      lineHeight: 1.2
    },
    heroSubtitle: {
      fontSize: '1.25rem',
      color: 'rgba(255,255,255,0.9)',
      marginBottom: '2rem',
      lineHeight: 1.6
    },
    btnGradient: {
      background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))',
      border: 'none',
      color: 'white',
      padding: '1rem 2rem',
      borderRadius: '50px',
      fontWeight: 600,
      fontSize: '1.1rem',
      transition: 'all 0.3s ease',
      boxShadow: '0 10px 30px rgba(99, 102, 241, 0.4)',
      cursor: 'pointer',
      textDecoration: 'none',
      display: 'inline-block'
    },
    btnOutlineGradient: {
      border: '2px solid transparent',
      background: 'transparent',
      color: 'white',
      padding: '1rem 2rem',
      borderRadius: '50px',
      fontWeight: 600,
      fontSize: '1.1rem',
      transition: 'all 0.3s ease',
      cursor: 'pointer',
      textDecoration: 'none',
      display: 'inline-block'
    },
    uploadZone: {
      background: isDragOver ? 'rgba(6, 182, 212, 0.15)' : 'rgba(255,255,255,0.1)',
      backdropFilter: 'blur(20px)',
      border: `3px dashed ${isDragOver ? 'var(--accent-color)' : 'rgba(255,255,255,0.3)'}`,
      borderRadius: '20px',
      padding: '3rem',
      textAlign: 'center',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      margin: '2rem 0',
      transform: isDragOver ? 'scale(1.02)' : 'scale(1)'
    },
    features: {
      padding: '100px 0',
      backgroundColor: theme === 'light' ? 'var(--light-bg)' : 'var(--dark-bg)'
    },
    featureCard: {
      background: theme === 'light' ? 'var(--light-surface)' : 'var(--dark-surface)',
      border: `1px solid ${theme === 'light' ? 'var(--light-border)' : 'var(--dark-border)'}`,
      borderRadius: '20px',
      padding: '2.5rem',
      textAlign: 'center',
      transition: 'all 0.3s ease',
      height: '100%',
      boxShadow: theme === 'light'
        ? '0 10px 30px rgba(0, 0, 0, 0.1)'
        : '0 10px 30px rgba(0, 0, 0, 0.3)',
      marginBottom: '2rem'
    },
    featureIcon: {
      width: '80px',
      height: '80px',
      background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))',
      borderRadius: '20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 1.5rem',
      fontSize: '2rem',
      color: 'white'
    },
    howItWorks: {
      padding: '100px 0',
      backgroundColor: theme === 'light' ? 'var(--light-surface)' : 'var(--dark-surface)',
      position: 'relative'
    },
    howItWorksStep: {
      background: theme === 'light' ? 'var(--light-bg)' : 'var(--dark-bg)',
      border: `1px solid ${theme === 'light' ? 'var(--light-border)' : 'var(--dark-border)'}`,
      borderRadius: '20px',
      padding: '2rem',
      transition: 'all 0.3s ease',
      height: '100%',
      marginBottom: '2rem',
      boxShadow: theme === 'light'
        ? '0 10px 30px rgba(0, 0, 0, 0.05)'
        : '0 10px 30px rgba(0, 0, 0, 0.2)'
    },
    stepNumber: {
      width: '50px',
      height: '50px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))',
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1.5rem',
      fontWeight: 'bold',
      marginBottom: '1rem',
      boxShadow: '0 5px 15px rgba(99, 102, 241, 0.3)'
    },
    aboutUs: {
      padding: '100px 0',
      backgroundColor: theme === 'light' ? 'var(--light-bg)' : 'var(--dark-bg)'
    },
    pricing: {
      padding: '100px 0',
      background: theme === 'light'
        ? 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)'
        : 'linear-gradient(135deg, var(--dark-surface) 0%, var(--dark-bg) 100%)'
    },
    pricingCard: {
      background: theme === 'light' ? 'var(--light-bg)' : 'var(--dark-bg)',
      border: `1px solid ${theme === 'light' ? 'var(--light-border)' : 'var(--dark-border)'}`,
      borderRadius: '20px',
      padding: '2.5rem',
      textAlign: 'center',
      transition: 'all 0.3s ease',
      position: 'relative',
      overflow: 'hidden',
      boxShadow: theme === 'light'
        ? '0 10px 30px rgba(0, 0, 0, 0.1)'
        : '0 10px 30px rgba(0, 0, 0, 0.3)',
      marginBottom: '2rem'
    },
    pricingCardFeatured: {
      border: '2px solid var(--primary-color)',
      transform: 'scale(1.05)'
    },
    reviews: {
      padding: '100px 0',
      backgroundColor: theme === 'light' ? 'var(--light-bg)' : 'var(--dark-bg)'
    },
    reviewCard: {
      background: theme === 'light' ? 'var(--light-surface)' : 'var(--dark-surface)',
      border: `1px solid ${theme === 'light' ? 'var(--light-border)' : 'var(--dark-border)'}`,
      borderRadius: '20px',
      padding: '2rem',
      height: '100%',
      boxShadow: theme === 'light'
        ? '0 10px 30px rgba(0, 0, 0, 0.1)'
        : '0 10px 30px rgba(0, 0, 0, 0.3)'
    },
    faq: {
      padding: '100px 0',
      backgroundColor: theme === 'light' ? 'var(--light-surface)' : 'var(--dark-surface)'
    },
    faqItem: {
      background: theme === 'light' ? 'var(--light-bg)' : 'var(--dark-bg)',
      border: `1px solid ${theme === 'light' ? 'var(--light-border)' : 'var(--dark-border)'}`,
      borderRadius: '10px',
      marginBottom: '1rem',
      padding: '1.5rem'
    },
    contactUs: {
      padding: '100px 0',
      backgroundColor: theme === 'light' ? 'var(--light-bg)' : 'var(--dark-bg)'
    },
    footer: {
      background: 'var(--dark-bg)',
      color: '#94a3b8',
      padding: '60px 0 30px'
    },
    themeToggle: {
      background: theme === 'light' ? 'var(--light-surface)' : 'var(--dark-surface)',
      border: `1px solid ${theme === 'light' ? 'var(--light-border)' : 'var(--dark-border)'}`,
      color: theme === 'light' ? '#1e293b' : '#f1f5f9',
      borderRadius: '50px',
      padding: '0.5rem 1rem',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    },
    loader: {
      border: `4px solid ${theme === 'light' ? 'var(--light-border)' : 'var(--dark-border)'}`,
      borderTop: '4px solid var(--primary-color)',
      borderRadius: '50%',
      width: '50px',
      height: '50px',
      animation: 'spin 1s linear infinite',
      margin: '0 auto'
    },
    paymentModalOverlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.7)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 2000
    },
    paymentModalContent: {
      backgroundColor: theme === 'light' ? 'var(--light-bg)' : 'var(--dark-surface)',
      padding: '2.5rem',
      borderRadius: '20px',
      width: '100%',
      maxWidth: '500px',
      position: 'relative',
      boxShadow: '0 15px 40px rgba(0,0,0,0.3)',
      color: theme === 'light' ? '#1e293b' : '#f1f5f9'
    },
    closeButton: {
      position: 'absolute',
      top: '15px',
      right: '15px',
      background: 'none',
      border: 'none',
      fontSize: '1.5rem',
      cursor: 'pointer',
      color: theme === 'light' ? '#64748b' : '#94a3b8'
    }
  };

  return (
    <div style={styles.root}>
      <nav className={"navbar navbar-expand-lg navbar-" + (theme === 'light' ? 'light bg-light' : 'dark bg-dark') + " px-3"}>
        <a className="navbar-brand fw-bold" href="/">DocChat</a>
        <div className="collapse navbar-collapse justify-content-end">
          <ul className="navbar-nav align-items-center gap-3">
            <li className="nav-item"><a className="nav-link" href="#features">Features</a></li>
            <li className="nav-item"><a className="nav-link" href="#how-it-works">How It Works</a></li>
            <li className="nav-item"><a className="nav-link" href="#about-us">About Us</a></li>
            <li className="nav-item"><a className="nav-link" href="#pricing">Pricing</a></li>
            <li className="nav-item"><a className="nav-link" href="#contact-us">Contact</a></li>
            {user ? (
              <>
                <span className="text-black fw-semibold me-2">👋 {user.user_name}</span>
                <button className="btn btn-outline-secondary btn-sm" onClick={() => { localStorage.clear(); setUser(null); }}>Logout</button>
              </>
            ) : (
              <>
                <button className="btn btn-outline-primary btn-sm" onClick={() => setShowLogin(true)}>Login</button>
                <button className="btn btn-primary btn-sm" onClick={() => setShowSignup(true)}>Sign Up</button>
              </>
            )}
            <button className="btn btn-sm ms-2" onClick={toggleTheme}>{theme === 'light' ? '🌙' : '☀️'}</button>
            <a href="/chat" className="btn btn-success btn-sm ms-2">Get Started</a>
          </ul>
        </div>
      </nav>  

      {/* Login/Signup Modal */}
      {(showLogin || showSignup) && (
  <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.85)" }}>
    <div className="modal-dialog modal-dialog-centered">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title">{showLogin ? 'Login' : 'Sign Up'}</h5>
          <button type="button" className="btn-close" onClick={() => { setShowLogin(false); setShowSignup(false); }}></button>
        </div>
        <div className="modal-body">
          {showLogin ? (
            <LoginForm onSuccess={(userData) => { setUser(userData); setShowLogin(false); }} />
          ) : (
            <RegisterForm onSuccess={(userData) => { setUser(userData); setShowSignup(false); }} />
          )}
        </div>
        <div className="modal-footer">
          {showLogin ? (
            <small>Don't have an account? <button className="btn btn-link p-0" onClick={() => { setShowLogin(false); setShowSignup(true); }}>Sign Up</button></small>
          ) : (
            <small>Already have an account? <button className="btn btn-link p-0" onClick={() => { setShowSignup(false); setShowLogin(true); }}>Login</button></small>
          )}
        </div>
      </div>
    </div>
  </div>
)}

      <section id="home" style={styles.hero}>
        <div style={styles.heroOverlay}></div>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6" style={styles.heroContent}>
              <h1 style={styles.heroTitle}>
                Awaken the Wisdom within Your Documents.
              </h1>
              <p style={styles.heroSubtitle}>
                Upload any document and let our advanced, RAG-powered AI chatbot provide precise, contextual answers.
                Experience the future of document interaction with domain-specific intelligence.
              </p>
              <div className="d-flex flex-wrap gap-3 mb-5">
                <a href="/chat" style={styles.btnGradient}>
                  🚀 Start Free Trial
                </a>
                <button style={styles.btnOutlineGradient} className="border-0">
                  ▶️ Watch Demo
                </button>
              </div>
              <div className="row text-center">
                <div className="col-3">
                  <h3 className="text-white">99.9%</h3>
                  <small className="text-white-50">Accuracy</small>
                </div>
                <div className="col-3">
                  <h3 className="text-white">50K+</h3>
                  <small className="text-white-50">Documents</small>
                </div>
                <div className="col-3">
                  <h3 className="text-white">24/7</h3>
                  <small className="text-white-50">Support</small>
                </div>
                <div className="col-3">
                  <h3 className="text-white">5★</h3>
                  <small className="text-white-50">Rating</small>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div
                style={styles.uploadZone}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                id="upload"
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileSelect}
                  accept=".pdf,.doc,.docx,.txt"
                  multiple
                  style={{ display: 'none' }}
                />

                {isUploading ? (
                  <div>
                    <div style={styles.loader}></div>
                    <p className="text-white mt-3">Processing your document...</p>
                  </div>
                ) : uploadSuccess ? (
                  <div>
                    <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>✅</div>
                    <h4 className="text-white mb-3">Document Uploaded Successfully!</h4>
                    <p className="text-white-50">Ready to start chatting with your document</p>
                    {selectedFiles.length > 0 && (
                      <div className="mt-3">
                        {selectedFiles.map((file, index) => (
                          <div key={index} className="text-white-50">
                            📄 {file.name}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div>
                    <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>📎</div>
                    <h4 className="text-white mb-3">Drop Your Documents Here</h4>
                    <p className="text-white-50 mb-3">Or click to browse files</p>
                    <small className="text-white-50">Supports PDF, Word, Text files up to 50MB</small>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={styles.features}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-4 fw-bold mb-3">Powerful Features</h2>
            <p className="lead" style={{ color: theme === 'light' ? '#64748b' : '#94a3b8' }}>
              Advanced RAG technology meets intuitive design
            </p>
          </div>
          <div className="row g-4">
            {[
              { icon: '🧠', title: 'Smart RAG Pipeline', desc: 'Advanced Retrieval-Augmented Generation ensures answers are sourced directly from your documents with perfect context preservation.' },
              { icon: '🛡️', title: 'Domain-Specific Focus', desc: 'Only questions related to your uploaded documents are answered. Irrelevant queries are intelligently filtered out.' },
              { icon: '📄', title: 'Multi-Format Support', desc: 'Support for PDF, Word documents, text files, and more. Our AI extracts and understands content from various formats.' },
              { icon: '🔍', title: 'Semantic Search', desc: 'Advanced semantic understanding finds relevant information even when questions are phrased differently than the source text.' },
              { icon: '🔒', title: 'Privacy & Security', desc: 'Your documents are processed securely with enterprise-grade encryption. Data privacy is our top priority.' },
              { icon: '📱', title: 'Mobile Responsive', desc: 'Access your document conversations from any device. Fully responsive design ensures perfect experience everywhere.' }
            ].map((feature, index) => (
              <div key={index} className="col-lg-4 col-md-6">
                <div style={styles.featureCard}>
                  <div style={styles.featureIcon}>
                    {feature.icon}
                  </div>
                  <h4 className="mb-3">{feature.title}</h4>
                  <p style={{ color: theme === 'light' ? '#64748b' : '#94a3b8' }}>
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" style={styles.howItWorks}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-4 fw-bold mb-3">How Bodhi Works</h2>
            <p className="lead" style={{ color: theme === 'light' ? '#64748b' : '#94a3b8' }}>
              Our RAG-powered chatbot transforms your documents into a smart knowledge base.
            </p>
          </div>
          <div className="row g-4">
            <div className="col-lg-4">
              <div style={styles.howItWorksStep}>
                <div style={styles.stepNumber}>1</div>
                <h5>Document Ingestion</h5>
                <p>You upload your document (PDF, DOCX, TXT). Our system securely ingests and processes the content, breaking it down into smaller, manageable chunks.</p>
              </div>
            </div>
            <div className="col-lg-4">
              <div style={styles.howItWorksStep}>
                <div style={styles.stepNumber}>2</div>
                <h5>Semantic Indexing</h5>
                <p>We use a Language Model (LLM) to convert these text chunks into numerical representations called embeddings. This creates a deep semantic index of your content, allowing for highly relevant search.</p>
              </div>
            </div>
            <div className="col-lg-4">
              <div style={styles.howItWorksStep}>
                <div style={styles.stepNumber}>3</div>
                <h5>Contextual Answering (RAG)</h5>
                <p>When you ask a question, our system retrieves the most relevant content chunks from your document's index. The LLM then uses this specific context to generate a realistic, simple, and accurate answer.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about-us" style={styles.aboutUs}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-4 fw-bold mb-3">About Us</h2>
            <p className="lead" style={{ color: theme === 'light' ? '#64748b' : '#94a3b8' }}>
              Our mission is to empower individuals and organizations to unlock the full potential of their data.
            </p>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <p className="lead" style={{ color: theme === 'light' ? '#64748b' : '#94a3b8', textAlign: 'center' }}>
                Bodhi was founded on the principle that knowledge should be accessible and easy to interact with. We are a team of AI enthusiasts and engineers dedicated to building intelligent solutions that simplify complex tasks. Our core technology is built on a state-of-the-art Retrieval-Augmented Generation (RAG) framework, ensuring that every answer is not just smart, but also accurate and directly traceable to your source documents. We believe in privacy, security, and the power of a conversational interface to bridge the gap between people and information.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" style={styles.pricing}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-4 fw-bold mb-3">Choose Your Plan</h2>
            <p className="lead" style={{ color: theme === 'light' ? '#64748b' : '#94a3b8' }}>
              Flexible pricing for individuals and teams
            </p>
          </div>
          <div className="row g-4 justify-content-center">
            {[
              {
                name: 'Starter',
                price: '$0',
                features: ['5 documents/month', '100 questions/month', 'Basic support', '5MB file limit'],
                buttonText: 'Get Started',
                featured: false
              },
              {
                name: 'Professional',
                price: '$29',
                features: ['Unlimited documents', 'Unlimited questions', 'Priority support', '50MB file limit', 'API access'],
                buttonText: 'Choose Plan',
                featured: true
              },
              {
                name: 'Enterprise',
                price: '$99',
                features: ['Everything in Pro', 'Team collaboration', 'Custom integrations', 'Dedicated support', 'White-label option'],
                buttonText: 'Contact Sales',
                featured: false
              }
            ].map((plan, index) => (
              <div key={index} className="col-lg-4 col-md-6">
                <div style={{ ...styles.pricingCard, ...(plan.featured ? styles.pricingCardFeatured : {}) }}>
                  {plan.featured && (
                    <div style={{
                      position: 'absolute',
                      top: '20px',
                      left: '-30px',
                      background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))',
                      color: 'white',
                      padding: '5px 40px',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      transform: 'rotate(-45deg)'
                    }}>
                      Most Popular
                    </div>
                  )}
                  <h3 className="mb-3">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="display-4 fw-bold">{plan.price}</span>
                    <span style={{ color: theme === 'light' ? '#64748b' : '#94a3b8' }}>/month</span>
                  </div>
                  <ul className="list-unstyled mb-4">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="mb-2">
                        <span style={{ color: 'var(--success-color)' }}>✓</span> {feature}
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={handleOpenPaymentModal}
                    style={plan.featured ? styles.btnGradient : styles.btnOutlineGradient}
                    className="w-100 border-0"
                  >
                    {plan.buttonText}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" style={styles.reviews}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-4 fw-bold mb-3">What Our Users Say</h2>
            <p className="lead" style={{ color: theme === 'light' ? '#64748b' : '#94a3b8' }}>
              Trusted by thousands of professionals to get quick and accurate answers.
            </p>
          </div>
          <div className="row g-4">
            {[
              { review: "Bodhi has revolutionized the way I interact with my legal documents. The answers are always spot-on and save me hours of searching.", author: "Sarah J.", role: "Legal Analyst" },
              { review: "I used to spend all day looking for specific data in research papers. With Bodhi, I get the exact information I need in seconds. It's a game-changer!", author: "Dr. Alex Chen", role: "Researcher" },
              { review: "The RAG technology is incredibly powerful. The chatbot's ability to stay on-topic and refer directly to my uploaded files is unparalleled.", author: "Michael B.", role: "Product Manager" },
            ].map((review, index) => (
              <div key={index} className="col-lg-4">
                <div style={styles.reviewCard}>
                  <p className="lead fst-italic">"{review.review}"</p>
                  <div className="d-flex align-items-center mt-4">
                    <div style={{ fontSize: '2rem', marginRight: '1rem' }}>⭐</div>
                    <div>
                      <h6 className="mb-0">{review.author}</h6>
                      <small style={{ color: theme === 'light' ? '#64748b' : '#94a3b8' }}>{review.role}</small>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" style={styles.faq}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-4 fw-bold mb-3">Frequently Asked Questions</h2>
            <p className="lead" style={{ color: theme === 'light' ? '#64748b' : '#94a3b8' }}>
              Find answers to common questions about Bodhi.
            </p>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-8">
              {[
                { question: 'What is RAG and why is it important?', answer: 'RAG stands for Retrieval-Augmented Generation. It’s a technique that combines a large language model with a retriever that pulls information from your specific documents. This ensures the AI provides answers based on factual data from your files, rather than relying on its pre-existing, generalized knowledge, which can be inaccurate.' },
                { question: 'How secure are my uploaded documents?', answer: 'Your security is our top priority. All documents are encrypted in transit and at rest. We use enterprise-grade security protocols, and your documents are never used to train public models. We offer a private and secure environment for your data.' },
                { question: 'What file types does Bodhi support?', answer: 'We currently support PDF, Microsoft Word (.doc, .docx), and plain text (.txt) files. We are continuously working to expand our support to more file formats in the future.' },
                { question: 'How does Bodhi ensure the answers are domain-specific?', answer: 'Our intelligent RAG pipeline is designed to be highly domain-aware. It cross-references your queries against the content of your uploaded documents. If a question is outside the scope of your files, the chatbot will politely inform you, preventing irrelevant or speculative answers.' },
              ].map((faq, index) => (
                <div key={index} style={styles.faqItem}>
                  <h5 className="mb-3">{faq.question}</h5>
                  <p className="mb-0" style={{ color: theme === 'light' ? '#64748b' : '#94a3b8' }}>
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Us Section */}
      <section id="contact-us" style={styles.contactUs}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-4 fw-bold mb-3">Contact Us</h2>
            <p className="lead" style={{ color: theme === 'light' ? '#64748b' : '#94a3b8' }}>
              We'd love to hear from you. Fill out the form below and we'll get in touch.
            </p>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-6">
              <form>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">Name</label>
                  <input type="text" className="form-control" id="name" style={{ backgroundColor: theme === 'light' ? 'var(--light-surface)' : 'var(--dark-bg)', color: 'inherit', border: `1px solid ${theme === 'light' ? 'var(--light-border)' : 'var(--dark-border)'}` }} />
                </div>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email address</label>
                  <input type="email" className="form-control" id="email" style={{ backgroundColor: theme === 'light' ? 'var(--light-surface)' : 'var(--dark-bg)', color: 'inherit', border: `1px solid ${theme === 'light' ? 'var(--light-border)' : 'var(--dark-border)'}` }} />
                </div>
                <div className="mb-3">
                  <label htmlFor="message" className="form-label">Message</label>
                  <textarea className="form-control" id="message" rows="4" style={{ backgroundColor: theme === 'light' ? 'var(--light-surface)' : 'var(--dark-bg)', color: 'inherit', border: `1px solid ${theme === 'light' ? 'var(--light-border)' : 'var(--dark-border)'}` }}></textarea>
                </div>
                <button type="submit" style={styles.btnGradient} className="border-0">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-4">
              <h5 className="text-white mb-3">
                🤖 Bodhi
              </h5>
              <p className="mb-3">Awaken the wisdom within your documents. Bodhi transforms your files into an intelligent, conversational knowledge base.</p>
              <div className="d-flex gap-3">
                <a href="#" className="text-white-50">🐦</a>
                <a href="#" className="text-white-50">💼</a>
                <a href="#" className="text-white-50">💻</a>
              </div>
            </div>
            <div className="col-lg-2 col-md-6">
              <h6 className="text-white mb-3">Product</h6>
              <ul className="list-unstyled">
                <li className="mb-2"><a href="#features" className="text-white-50 text-decoration-none">Features</a></li>
                <li className="mb-2"><a href="#pricing" className="text-white-50 text-decoration-none">Pricing</a></li>
                <li className="mb-2"><a href="#" className="text-white-50 text-decoration-none">API</a></li>
                <li className="mb-2"><a href="#" className="text-white-50 text-decoration-none">Documentation</a></li>
              </ul>
            </div>
            <div className="col-lg-2 col-md-6">
              <h6 className="text-white mb-3">Company</h6>
              <ul className="list-unstyled">
                <li className="mb-2"><a href="#about-us" className="text-white-50 text-decoration-none">About Us</a></li>
                <li className="mb-2"><a href="#" className="text-white-50 text-decoration-none">Blog</a></li>
                <li className="mb-2"><a href="#" className="text-white-50 text-decoration-none">Careers</a></li>
                <li className="mb-2"><a href="#contact-us" className="text-white-50 text-decoration-none">Contact</a></li>
              </ul>
            </div>
            <div className="col-lg-2 col-md-6">
              <h6 className="text-white mb-3">Support</h6>
              <ul className="list-unstyled">
                <li className="mb-2"><a href="#" className="text-white-50 text-decoration-none">Help Center</a></li>
                <li className="mb-2"><a href="#" className="text-white-50 text-decoration-none">Community</a></li>
                <li className="mb-2"><a href="#" className="text-white-50 text-decoration-none">Status</a></li>
                <li className="mb-2"><a href="#" className="text-white-50 text-decoration-none">Security</a></li>
              </ul>
            </div>
            <div className="col-lg-2 col-md-6">
              <h6 className="text-white mb-3">Legal</h6>
              <ul className="list-unstyled">
                <li className="mb-2"><a href="#" className="text-white-50 text-decoration-none">Privacy</a></li>
                <li className="mb-2"><a href="#" className="text-white-50 text-decoration-none">Terms</a></li>
                <li className="mb-2"><a href="#" className="text-white-50 text-decoration-none">Cookie Policy</a></li>
                <li className="mb-2"><a href="#" className="text-white-50 text-decoration-none">Licenses</a></li>
              </ul>
            </div>
          </div>
          <hr className="my-4 opacity-25" />
          <div className="row align-items-center">
            <div className="col-md-6">
              <p className="mb-0">&copy; 2025 Bodhi. All rights reserved.</p>
            </div>
            <div className="col-md-6 text-md-end">
              <small className="text-white-50">Made with ❤️ for better document interactions</small>
            </div>
          </div>
        </div>
      </footer>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div style={styles.paymentModalOverlay}>
          <div style={styles.paymentModalContent}>
            <button onClick={handleClosePaymentModal} style={styles.closeButton}>&times;</button>
            <h4 className="mb-4 text-center">Complete Your Payment</h4>
            <form>
              <div className="mb-3">
                <label htmlFor="card-number" className="form-label">Card Number</label>
                <input type="text" className="form-control" id="card-number" placeholder="**** **** **** ****" />
              </div>
              <div className="row mb-3">
                <div className="col">
                  <label htmlFor="expiry-date" className="form-label">Expiry Date</label>
                  <input type="text" className="form-control" id="expiry-date" placeholder="MM/YY" />
                </div>
                <div className="col">
                  <label htmlFor="cvc" className="form-label">CVC</label>
                  <input type="text" className="form-control" id="cvc" placeholder="***" />
                </div>
              </div>
              <div className="mb-3">
                <label htmlFor="card-holder" className="form-label">Card Holder Name</label>
                <input type="text" className="form-control" id="card-holder" />
              </div>
              <button type="submit" style={styles.btnGradient} className="w-100 mt-4 border-0">Pay Now</button>
            </form>
          </div>
        </div>
      )}

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .btn-gradient:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 40px rgba(99, 102, 241, 0.6);
        }

        .btn-outline-gradient:hover {
          background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
          transform: translateY(-3px);
        }

        .feature-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
        }

        .how-it-works-step:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.1);
        }

        .pricing-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
        }

        .pricing-card.featured:hover {
          transform: scale(1.05) translateY(-10px);
        }

        .review-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
        }

        html {
          scroll-behavior: smooth;
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.5rem !important;
          }

          .pricing-card.featured {
            transform: none !important;
            margin-top: 0 !important;
          }
        }
      `}</style>
      </div>
  );
};

export default Hero;