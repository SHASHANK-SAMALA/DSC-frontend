import React from 'react';

const FAQ = () => {
  const faqs = [
    {
      question: 'How does DocChat AI work?',
      answer: 'DocChat AI uses advanced RAG (Retrieval-Augmented Generation) technology to analyze your documents. When you upload a file, our AI creates intelligent embeddings that capture the context and meaning of your content. When you ask a question, we retrieve the most relevant sections from your document and generate accurate, contextual answers.'
    },
    {
      question: 'What types of documents can I upload?',
      answer: 'We support a wide range of document formats, including PDFs, Word documents, text files, and more. Our system automatically extracts the text from your files and processes it for analysis.'
    },
    {
      question: 'Is my data secure?',
      answer: 'Yes, your data is our top priority. We use enterprise-grade encryption to protect your documents and conversations. We never store your files permanently, and we never share your data with third parties.'
    },
    {
      question: 'Can I use DocChat AI for free?',
      answer: 'Yes, we offer a free plan that allows you to upload a limited number of documents and ask a limited number of questions. This is a great way to try out DocChat AI and see how it can help you.'
    },
    {
      question: 'What is RAG technology?',
      answer: 'RAG (Retrieval-Augmented Generation) is an AI framework that combines information retrieval with text generation. It allows our AI to provide more accurate and contextual answers by grounding its responses in your specific documents.'
    },
    {
      question: 'How accurate is DocChat AI?',
      answer: 'We strive for the highest level of accuracy. Our AI is constantly improving, and we use advanced techniques to ensure that our responses are precise and reliable. We also provide citations to the relevant sections in your document so you can verify the information yourself.'
    },
    {
      question: 'Can I use DocChat AI in multiple languages?',
      answer: 'Yes, we support multiple languages. You can upload documents in various languages and ask questions in your preferred language. Our AI will automatically detect the language and provide accurate responses.'
    },
    {
      question: 'What if I have a question that DocChat AI can\'t answer?',
      answer: 'Our AI is designed to answer questions based on the content of your documents. If you ask a question that is not directly addressed in your files, we may not be able to provide a complete answer. However, we are constantly working to improve our AI\'s capabilities and expand its knowledge base.'
    }
  ];

  return (
    <section style={{
      padding: '100px 0',
      backgroundColor: '#1a1a1a',
      color: 'white'
    }} id="faq">
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 2rem'
      }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h2 style={{
            fontSize: '3rem',
            fontWeight: 'bold',
            marginBottom: '1rem',
            background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Frequently Asked Questions
          </h2>
          <p style={{
            fontSize: '1.3rem',
            color: '#ccc',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            Everything you need to know about DocChat AI
          </p>
        </div>

        {/* FAQ Items */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gap: '2rem'
        }}>
          {faqs.map((faq, index) => (
            <div key={index} style={{
              backgroundColor: '#111',
              padding: '2.5rem',
              borderRadius: '20px',
              border: '2px solid #333',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.borderColor = '#667eea';
              e.currentTarget.style.transform = 'translateY(-5px)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.borderColor = '#333';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
            >
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                marginBottom: '1rem',
                color: '#667eea'
              }}>
                {faq.question}
              </h3>
              <p style={{
                color: '#ccc',
                lineHeight: '1.7',
                fontSize: '1.1rem'
              }}>
                {faq.answer}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div style={{
          textAlign: 'center',
          backgroundColor: '#0a0a0a',
          padding: '4rem',
          borderRadius: '20px',
          marginTop: '5rem'
        }}>
          <h3 style={{
            fontSize: '2.2rem',
            marginBottom: '1.5rem',
            color: 'white'
          }}>
            Still Have Questions?
          </h3>
          <p style={{
            fontSize: '1.2rem',
            color: '#ccc',
            marginBottom: '2.5rem',
            maxWidth: '600px',
            margin: '0 auto 2.5rem'
          }}>
            Contact our support team for personalized assistance
          </p>
          <button style={{
            padding: '1rem 2.5rem',
            fontSize: '1.1rem',
            fontWeight: 'bold',
            border: 'none',
            borderRadius: '25px',
            cursor: 'pointer',
            background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            transition: 'transform 0.3s ease'
          }}
          onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
          onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
          >
            Contact Support 🚀
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
