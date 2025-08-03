import React from 'react';

const HowItWorks = () => {
  const steps = [
    {
      number: '01',
      title: 'Upload Your Document',
      description: 'Simply drag and drop your PDF, Word document, or text file into our secure upload interface.',
      icon: '📤'
    },
    {
      number: '02',
      title: 'AI Processing & Analysis',
      description: 'Our advanced RAG technology processes your document, creating intelligent embeddings for precise understanding.',
      icon: '🧠'
    },
    {
      number: '03',
      title: 'Ask Any Question',
      description: 'Type your questions naturally. Our AI understands context and provides accurate answers from your document.',
      icon: '❓'
    },
    {
      number: '04',
      title: 'Get Instant Answers',
      description: 'Receive detailed, accurate responses with direct references to relevant sections in your document.',
      icon: '✨'
    }
  ];

  return (
    <section style={{
      padding: '100px 0',
      backgroundColor: '#111111',
      color: 'white'
    }} id="how-it-works">
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 2rem'
      }}>
        <h2 style={{
          textAlign: 'center',
          fontSize: '3rem',
          fontWeight: 'bold',
          marginBottom: '1rem',
          background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          How DocChat AI Works
        </h2>
        <p style={{
          textAlign: 'center',
          fontSize: '1.3rem',
          color: '#ccc',
          marginBottom: '5rem',
          maxWidth: '600px',
          margin: '0 auto 5rem'
        }}>
          Transform your documents into intelligent conversations in just 4 simple steps
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '3rem',
          marginBottom: '5rem'
        }}>
          {steps.map((step, index) => (
            <div 
              key={index}
              style={{
                backgroundColor: '#1a1a1a',
                padding: '2.5rem',
                borderRadius: '20px',
                textAlign: 'center',
                position: 'relative',
                border: '2px solid #333',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.borderColor = '#667eea';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(102, 126, 234, 0.2)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = '#333';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{
                position: 'absolute',
                top: '-15px',
                left: '50%',
                transform: 'translateX(-50%)',
                backgroundColor: '#667eea',
                color: 'white',
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem',
                fontWeight: 'bold',
                boxShadow: '0 5px 15px rgba(102, 126, 234, 0.4)'
              }}>
                {step.number}
              </div>
              
              <div style={{ fontSize: '4rem', marginBottom: '1.5rem', marginTop: '1rem' }}>
                {step.icon}
              </div>
              
              <h3 style={{
                fontSize: '1.6rem',
                fontWeight: 'bold',
                marginBottom: '1.5rem',
                color: 'white'
              }}>
                {step.title}
              </h3>
              
              <p style={{
                color: '#ccc',
                lineHeight: '1.7',
                fontSize: '1.1rem'
              }}>
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Flow Arrows for larger screens */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '2rem',
          marginBottom: '3rem',
          flexWrap: 'wrap'
        }}>
          <div style={{
            padding: '1rem 2rem',
            backgroundColor: '#0a0a0a',
            borderRadius: '15px',
            border: '2px solid #667eea',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>⚡</div>
            <div style={{ color: '#667eea', fontWeight: 'bold' }}>Fast Processing</div>
            <div style={{ color: '#ccc', fontSize: '0.9rem' }}>Under 30 seconds</div>
          </div>
          
          <div style={{
            padding: '1rem 2rem',
            backgroundColor: '#0a0a0a',
            borderRadius: '15px',
            border: '2px solid #667eea',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🎯</div>
            <div style={{ color: '#667eea', fontWeight: 'bold' }}>High Accuracy</div>
            <div style={{ color: '#ccc', fontSize: '0.9rem' }}>99.9% precision</div>
          </div>
          
          <div style={{
            padding: '1rem 2rem',
            backgroundColor: '#0a0a0a',
            borderRadius: '15px',
            border: '2px solid #667eea',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🔒</div>
            <div style={{ color: '#667eea', fontWeight: 'bold' }}>Secure</div>
            <div style={{ color: '#ccc', fontSize: '0.9rem' }}>Enterprise-grade</div>
          </div>
        </div>

        <div style={{
          textAlign: 'center',
          backgroundColor: '#1a1a1a',
          padding: '3rem',
          borderRadius: '20px',
          border: '2px solid #333'
        }}>
          <h3 style={{
            fontSize: '2rem',
            marginBottom: '1.5rem',
            color: 'white'
          }}>
            Ready to Try It Yourself?
          </h3>
          <p style={{
            color: '#ccc',
            marginBottom: '2rem',
            fontSize: '1.1rem'
          }}>
            Experience the power of AI-driven document analysis in just minutes
          </p>
          <button style={{
            padding: '1rem 2.5rem',
            fontSize: '1.2rem',
            fontWeight: 'bold',
            border: 'none',
            borderRadius: '25px',
            cursor: 'pointer',
            background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            transition: 'transform 0.3s ease',
            boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)'
          }}
          onMouseOver={(e) => {
            e.target.style.transform = 'translateY(-3px)';
            e.target.style.boxShadow = '0 12px 35px rgba(102, 126, 234, 0.6)';
          }}
          onMouseOut={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.4)';
          }}
          >
            Start Free Trial 🚀
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
