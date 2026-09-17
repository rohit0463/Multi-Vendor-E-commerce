import React, { useState, useRef, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { analyzeUserQuery } from '../utils/aiEngine';

export const GhostAI = ({ onViewProduct }) => {
  const { addToCart, formatCurrency, products, vendors } = useShop();
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeFollowUps, setActiveFollowUps] = useState([
    "Best ANC headphones",
    "Gifts for programmers",
    "Hoodies under ₹2000",
    "How does shipping work?"
  ]);

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'assistant',
      text: "👋 Welcome! I'm your **Ghost AI Concierge**.\n\nAsk me about specific specs, budgets, gift ideas, creator studios, or policies (e.g. *\"show desk setups under ₹4000\"*, *\"compare headphones\"*, *\"return policy\"*). How can I assist you today?",
      products: []
    }
  ]);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  // Format markdown helper (converts **text** to bold and handles linebreaks)
  const renderFormattedText = (text) => {
    if (!text) return null;
    const lines = text.split('\n');
    return lines.map((line, lIdx) => {
      // Parse **bold** parts
      const parts = line.split(/(\*\*.*?\*\*)/g);
      return (
        <span key={lIdx} style={{ display: 'block', minHeight: line.trim() ? undefined : '0.5rem' }}>
          {parts.map((part, pIdx) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return <strong key={pIdx} style={{ color: 'var(--text-primary)' }}>{part.slice(2, -2)}</strong>;
            }
            return part;
          })}
        </span>
      );
    });
  };

  const handleSendMessage = async (textToSend) => {
    const query = textToSend || inputMessage;
    if (!query.trim() || loading) return;

    // Add user message
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: query,
      products: []
    };
    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setLoading(true);

    // Simulate intelligent thinking delay (400ms) for natural feel
    setTimeout(async () => {
      // First attempt backend API if running
      let serverAnswer = null;
      try {
        const response = await fetch('/api/ai/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: query })
        });
        const data = await response.json();
        if (data.success && data.reply) {
          serverAnswer = data;
        }
      } catch (e) {
        // Backend offline, fallback seamlessly to local AI engine
      }

      // Execute comprehensive local AI engine
      const analysis = analyzeUserQuery(query, products, vendors);

      const finalReply = serverAnswer?.reply || analysis.reply;
      const finalProducts = (serverAnswer?.products && serverAnswer.products.length) ? serverAnswer.products : analysis.products;

      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'assistant',
          text: finalReply,
          products: finalProducts || []
        }
      ]);

      if (analysis.followUps && analysis.followUps.length > 0) {
        setActiveFollowUps(analysis.followUps);
      }

      setLoading(false);
    }, 350);
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: Date.now(),
        sender: 'assistant',
        text: "Conversation cleared. What requirement or product can I help you find?",
        products: []
      }
    ]);
  };

  return (
    <>
      {/* Floating Action Button */}
      <button 
        className="ghost-ai-fab"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open AI Shopping Concierge"
      >
        {isOpen ? (
          <span style={{ fontSize: '1.4rem' }}>✕</span>
        ) : (
          <span style={{ fontSize: '1.6rem' }}>🤖</span>
        )}
      </button>

      {/* Floating Chat Window */}
      {isOpen && (
        <div className="ghost-ai-window" style={{ width: 420, height: 560 }}>
          {/* Header */}
          <div className="ai-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <div style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: 'var(--color-emerald)',
                boxShadow: '0 0 8px var(--color-emerald)'
              }} />
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Ghost AI Concierge</h4>
                <span style={{ fontSize: '0.72rem', color: 'var(--color-accent)' }}>Requirement-Aware Engine v2.0</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <button 
                onClick={handleClearChat}
                title="Reset conversation"
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '0.75rem', cursor: 'pointer' }}
              >
                Clear
              </button>
              <button 
                onClick={() => setIsOpen(false)}
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '1.1rem', cursor: 'pointer' }}
              >
                ✕
              </button>
            </div>
          </div>

          {/* Quick Prompts Carousel */}
          {activeFollowUps.length > 0 && (
            <div style={{
              padding: '0.5rem 0.8rem',
              background: 'rgba(255, 255, 255, 0.02)',
              borderBottom: '1px solid var(--border-subtle)',
              display: 'flex',
              gap: '0.4rem',
              overflowX: 'auto'
            }}>
              {activeFollowUps.map((chip, idx) => (
                <button 
                  key={idx}
                  className="btn btn-sm btn-outline"
                  style={{ fontSize: '0.72rem', whiteSpace: 'nowrap', padding: '0.2rem 0.6rem' }}
                  onClick={() => handleSendMessage(chip)}
                >
                  💡 {chip}
                </button>
              ))}
            </div>
          )}

          {/* Chat Messages Body */}
          <div className="ai-messages" style={{ fontSize: '0.86rem' }}>
            {messages.map(msg => (
              <div key={msg.id} className={`ai-bubble ${msg.sender}`}>
                <div>{renderFormattedText(msg.text)}</div>

                {/* Render Attached Products */}
                {msg.products && msg.products.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.65rem' }}>
                    {msg.products.map(prod => (
                      <div key={prod.id} className="ai-product-card" style={{ background: 'rgba(9, 13, 22, 0.9)', border: '1px solid var(--border-card)' }}>
                        <img 
                          src={prod.image} 
                          alt={prod.name}
                          onClick={() => onViewProduct && onViewProduct(prod)}
                          style={{ cursor: 'pointer', width: 50, height: 50, borderRadius: 'var(--radius-sm)' }}
                        />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div 
                            style={{
                              fontSize: '0.82rem',
                              fontWeight: 700,
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              cursor: 'pointer'
                            }}
                            onClick={() => onViewProduct && onViewProduct(prod)}
                            title={prod.name}
                          >
                            {prod.name}
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.2rem' }}>
                            <span style={{ fontSize: '0.8rem', color: 'var(--color-accent)', fontWeight: 800 }}>
                              {formatCurrency(prod.price)}
                            </span>
                            <span style={{ fontSize: '0.72rem', color: 'var(--color-amber)' }}>
                              ★ {prod.rating}
                            </span>
                          </div>
                        </div>
                        <button 
                          className="btn btn-sm btn-primary"
                          style={{ padding: '0.3rem 0.6rem', fontSize: '0.74rem' }}
                          onClick={() => addToCart(prod)}
                        >
                          + Cart
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="ai-bubble assistant" style={{ fontStyle: 'italic', color: 'var(--text-muted)' }}>
                <span>Analyzing catalog requirements...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <form 
            className="ai-input-bar"
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
          >
            <input 
              type="text" 
              className="form-input" 
              placeholder="Ask by budget, specs, gift ideas, policies..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              style={{ fontSize: '0.86rem', padding: '0.55rem 0.85rem' }}
            />
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={loading || !inputMessage.trim()}
              style={{ padding: '0.55rem 1rem' }}
            >
              Send
            </button>
          </form>
        </div>
      )}
    </>
  );
};
