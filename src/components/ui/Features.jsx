import React from 'react';

const Features = () => {
  const features = [
    {
      icon: '🤖',
      title: 'AI-Powered Analysis',
      description: 'Advanced language models understand your documents contextually, providing human-like responses to complex queries about your content.'
    },
    {
      icon: '📄',
      title: 'Multi-Format Support',
      description: 'Upload PDFs, Word documents, research papers, manuals, and more. Our system extracts and processes text from various document formats.'
    },
    {
      icon: '⚡',
      title: 'Lightning Fast Responses',
      description: 'Get instant answers to your questions. Our optimized RAG pipeline ensures quick processing and immediate responses to your queries.'
    },
    {
      icon: '🔒',
      title: 'Secure & Private',
      description: 'Your documents are encrypted and processed securely. We never store your sensitive information or share it with third parties.'
    },
    {
      icon: '📊',
      title: 'Smart Insights',
      description: 'Beyond simple Q&A, get summaries, key insights, and analytical breakdowns of your document content with intelligent data extraction.'
    },
    {
      icon: '🌐',
      title: 'Multi-Language Support',
      description: 'Process documents in multiple languages and ask questions in your preferred language for global accessibility.'
    }
  ];

  return (
    <section style={{
      padding: '100px 0',
      backgroundColor: '#0a0a0a',
      color: 'white'
    }} id="features">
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
          Powerful Features for Document Intelligence
        </h2>
        <p style={{
          textAlign: 'center',
          fontSize: '1.3rem',
          color: '#ccc',
          marginBottom: '5rem',
          maxWidth: '600px',
          margin: '0 auto 5rem'
        }}>
          Discover how our advanced AI technology transforms static documents into interactive knowledge bases
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '2.5rem',
          marginBottom: '5rem'
        }}>
          {features.map((feature, index) => (
            <div 
              key={index} 
              style={{
                backgroundColor: '#111',
                padding: '2.5rem',
                borderRadius: '20px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                textAlign: 'center',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                border: '2px solid #333',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.boxShadow = '0 20px 50px rgba(102, 126, 234, 0.3)';
                e.currentTarget.style.borderColor = '#667eea';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
                e.currentTarget.style.borderColor = '#333';
              }}
            >
              <div style={{
                position: 'absolute',
                top: '-50%',
                left: '-50%',
                width: '200%',
                height: '200%',
                background: 'linear-gradient(45deg, rgba(102, 126, 234, 0.05) 0%, transparent 50%)',
                transform: 'rotate(45deg)',
                transition: 'opacity 0.3s ease',
                opacity: 0,
                pointerEvents: 'none'
              }}></div>
              <span style={{
                fontSize: '4rem',
                marginBottom: '1.5rem',
                display: 'block'
              }}>
                {feature.icon}
              </span>
              <h3 style={{
                fontSize: '1.6rem',
                fontWeight: 'bold',
                marginBottom: '1.5rem',
                color: 'white'
              }}>
                {feature.title}
              </h3>
              <p style={{
                color: '#ccc',
                lineHeight: '1.7',
                fontSize: '1.1rem'
              }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div style={{
          textAlign: 'center',
          backgroundColor: '#111',
          padding: '4rem',
          borderRadius: '20px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          border: '2px solid #333'
        }}>
          <h3 style={{
            fontSize: '2.2rem',
            marginBottom: '1.5rem',
            color: 'white'
          }}>
            Ready to Experience the Future of Document Interaction?
          </h3>
          <p style={{
            color: '#ccc',
            marginBottom: '2.5rem',
            fontSize: '1.2rem',
            maxWidth: '600px',
            margin: '0 auto 2.5rem'
          }}>
            Join thousands of professionals who are already transforming their workflow with DocChat AI
          </p>
          <button style={{
            padding: '1.2rem 3rem',
            fontSize: '1.2rem',
            fontWeight: 'bold',
            border: 'none',
            borderRadius: '30px',
            cursor: 'pointer',
            background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            transition: 'all 0.3s ease',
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
            Get Started Free 🚀
          </button>
        </div>
      </div>
    </section>
  );
};

export default Features;
