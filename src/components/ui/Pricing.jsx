import React from 'react';

const Pricing = () => {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: '/month',
      description: 'Perfect for trying out DocChat AI',
      features: [
        '5 documents per month',
        '10 questions per document',
        'Basic AI responses',
        'PDF support only',
        'Email support',
        '48-hour response time'
      ],
      highlighted: false,
      buttonText: 'Start Free',
      buttonStyle: 'outline'
    },
    {
      name: 'Professional',
      price: '$29',
      period: '/month',
      description: 'For professionals and small teams',
      features: [
        '100 documents per month',
        'Unlimited questions',
        'Advanced AI responses',
        'All file formats supported',
        'Priority email support',
        'Document history',
        'Export conversations',
        '24-hour response time'
      ],
      highlighted: true,
      buttonText: 'Start Pro Trial',
      buttonStyle: 'filled'
    },
    {
      name: 'Enterprise',
      price: '$99',
      period: '/month',
      description: 'For large teams and organizations',
      features: [
        'Unlimited documents',
        'Unlimited questions',
        'Premium AI responses',
        'All file formats + OCR',
        'Phone & email support',
        'Team collaboration',
        'API access',
        'Custom integrations',
        'SLA guarantee',
        '2-hour response time'
      ],
      highlighted: false,
      buttonText: 'Contact Sales',
      buttonStyle: 'outline'
    }
  ];

  const faqs = [
    {
      question: 'Can I change plans anytime?',
      answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.'
    },
    {
      question: 'Is there a free trial?',
      answer: 'Yes! All paid plans come with a 14-day free trial. No credit card required.'
    },
    {
      question: 'What file formats do you support?',
      answer: 'We support PDF, Word, PowerPoint, Excel, and text files. Enterprise plans include OCR for scanned documents.'
    },
    {
      question: 'How secure is my data?',
      answer: 'We use enterprise-grade encryption and never store your documents permanently. All data is processed securely.'
    }
  ];

  return (
    <section style={{
      padding: '100px 0',
      backgroundColor: '#111111',
      color: 'white'
    }} id="pricing">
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
            Simple, Transparent Pricing
          </h2>
          <p style={{
            fontSize: '1.3rem',
            color: '#ccc',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            Choose the perfect plan for your document analysis needs
          </p>
        </div>

        {/* Pricing Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem',
          marginBottom: '5rem'
        }}>
          {plans.map((plan, index) => (
            <div key={index} style={{
              backgroundColor: plan.highlighted ? '#1a1a2e' : '#1a1a1a',
              padding: '3rem 2rem',
              borderRadius: '20px',
              border: plan.highlighted ? '3px solid #667eea' : '2px solid #333',
              position: 'relative',
              textAlign: 'center',
              transition: 'all 0.3s ease',
              transform: plan.highlighted ? 'scale(1.05)' : 'scale(1)'
            }}
            onMouseOver={(e) => {
              if (!plan.highlighted) {
                e.currentTarget.style.borderColor = '#667eea';
                e.currentTarget.style.transform = 'scale(1.02)';
              }
            }}
            onMouseOut={(e) => {
              if (!plan.highlighted) {
                e.currentTarget.style.borderColor = '#333';
                e.currentTarget.style.transform = 'scale(1)';
              }
            }}
            >
              {plan.highlighted && (
                <div style={{
                  position: 'absolute',
                  top: '-15px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  backgroundColor: '#667eea',
                  color: 'white',
                  padding: '0.5rem 2rem',
                  borderRadius: '20px',
                  fontSize: '0.9rem',
                  fontWeight: 'bold'
                }}>
                  Most Popular
                </div>
              )}

              <h3 style={{
                fontSize: '2rem',
                fontWeight: 'bold',
                marginBottom: '1rem',
                color: plan.highlighted ? '#667eea' : 'white'
              }}>
                {plan.name}
              </h3>

              <div style={{ marginBottom: '1rem' }}>
                <span style={{
                  fontSize: '3.5rem',
                  fontWeight: 'bold',
                  color: 'white'
                }}>
                  {plan.price}
                </span>
                <span style={{
                  fontSize: '1.2rem',
                  color: '#ccc'
                }}>
                  {plan.period}
                </span>
              </div>

              <p style={{
                color: '#ccc',
                marginBottom: '2rem',
                fontSize: '1.1rem'
              }}>
                {plan.description}
              </p>

              <ul style={{
                listStyle: 'none',
                padding: 0,
                margin: '0 0 2.5rem 0',
                textAlign: 'left'
              }}>
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} style={{
                    padding: '0.75rem 0',
                    display: 'flex',
                    alignItems: 'center',
                    color: '#e0e0e0'
                  }}>
                    <span style={{
                      color: '#667eea',
                      marginRight: '1rem',
                      fontSize: '1.2rem'
                    }}>
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <button style={{
                width: '100%',
                padding: '1rem',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                borderRadius: '10px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                ...(plan.buttonStyle === 'filled' ? {
                  background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none'
                } : {
                  backgroundColor: 'transparent',
                  color: '#667eea',
                  border: '2px solid #667eea'
                })
              }}
              onMouseOver={(e) => {
                if (plan.buttonStyle === 'outline') {
                  e.target.style.backgroundColor = '#667eea';
                  e.target.style.color = 'white';
                } else {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.4)';
                }
              }}
              onMouseOut={(e) => {
                if (plan.buttonStyle === 'outline') {
                  e.target.style.backgroundColor = 'transparent';
                  e.target.style.color = '#667eea';
                } else {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'none';
                }
              }}
              >
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>

        {/* Feature Comparison */}
        <div style={{
          backgroundColor: '#0a0a0a',
          padding: '3rem',
          borderRadius: '20px',
          marginBottom: '4rem'
        }}>
          <h3 style={{
            fontSize: '2rem',
            textAlign: 'center',
            marginBottom: '2rem',
            color: 'white'
          }}>
            Feature Comparison
          </h3>
          
          <div style={{
            overflowX: 'auto'
          }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse',
              backgroundColor: '#111',
              borderRadius: '10px',
              overflow: 'hidden'
            }}>
              <thead>
                <tr style={{ backgroundColor: '#667eea' }}>
                  <th style={{ padding: '1rem', textAlign: 'left', color: 'white' }}>Feature</th>
                  <th style={{ padding: '1rem', textAlign: 'center', color: 'white' }}>Free</th>
                  <th style={{ padding: '1rem', textAlign: 'center', color: 'white' }}>Professional</th>
                  <th style={{ padding: '1rem', textAlign: 'center', color: 'white' }}>Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Documents per month', '5', '100', 'Unlimited'],
                  ['Questions per document', '10', 'Unlimited', 'Unlimited'],
                  ['File formats', 'PDF only', 'All formats', 'All + OCR'],
                  ['API Access', '✗', '✗', '✓'],
                  ['Team collaboration', '✗', '✓', '✓'],
                  ['Priority support', '✗', '✓', '✓'],
                  ['SLA guarantee', '✗', '✗', '✓']
                ].map((row, index) => (
                  <tr key={index} style={{
                    borderBottom: '1px solid #333'
                  }}>
                    <td style={{ padding: '1rem', color: 'white', fontWeight: '600' }}>{row[0]}</td>
                    <td style={{ padding: '1rem', textAlign: 'center', color: '#ccc' }}>{row[1]}</td>
                    <td style={{ padding: '1rem', textAlign: 'center', color: '#ccc' }}>{row[2]}</td>
                    <td style={{ padding: '1rem', textAlign: 'center', color: '#ccc' }}>{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ Section */}
        <div style={{
          backgroundColor: '#1a1a1a',
          padding: '3rem',
          borderRadius: '20px',
          border: '2px solid #333'
        }}>
          <h3 style={{
            fontSize: '2rem',
            textAlign: 'center',
            marginBottom: '2rem',
            color: 'white'
          }}>
            Frequently Asked Questions
          </h3>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            {faqs.map((faq, index) => (
              <div key={index} style={{
                padding: '1.5rem',
                backgroundColor: '#111',
                borderRadius: '10px',
                border: '1px solid #333'
              }}>
                <h4 style={{
                  fontSize: '1.2rem',
                  marginBottom: '1rem',
                  color: '#667eea'
                }}>
                  {faq.question}
                </h4>
                <p style={{
                  color: '#ccc',
                  lineHeight: '1.6'
                }}>
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
