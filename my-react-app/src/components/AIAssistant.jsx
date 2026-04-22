import { useState, useRef, useEffect } from 'react';
import { api, getImageUrl } from '../Services/api';
import { getRecommendations } from '../Services/recommendationService';
import { Link } from 'react-router-dom';
import './AIAssistant.css';

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState([
    { type: 'bot', text: 'Hello! I am your Expert Shopping Assistant. What are you looking for today?' }
  ]);
  const [products, setProducts] = useState([]);
  const chatEndRef = useRef(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await api.getProducts();
        setProducts(data);
      } catch (err) {
        console.error("Failed to load products for assistant", err);
      }
    };
    loadProducts();
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage = { type: 'user', text: inputValue };
    setMessages(prev => [...prev, userMessage]);
    
    // Analyze and get recommendations
    const recommendations = getRecommendations(inputValue, products);
    
    setTimeout(() => {
      let botResponse = { type: 'bot', text: "I've analyzed your request. Here are the best matches for you:" };
      
      if (recommendations.length === 0 || recommendations[0].matchScore < 10) {
        botResponse.text = "I couldn't find a perfect match, but you might like these versatile options:";
      }

      // Find the actual product objects
      const recommendedProducts = recommendations.map(rec => ({
        ...products.find(p => (p._id || p.id) === rec.productId),
        matchReason: rec.reason
      })).filter(p => p._id || p.id);

      const botMessage = { 
        type: 'bot', 
        text: botResponse.text,
        recommendations: recommendedProducts
      };

      setMessages(prev => [...prev, botMessage]);
    }, 600);

    setInputValue('');
  };

  return (
    <div className="ai-assistant-wrapper">
      {!isOpen && (
        <div className="ai-bubble" onClick={() => setIsOpen(true)}>
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
        </div>
      )}

      {isOpen && (
        <div className="ai-chat-window">
          <div className="ai-chat-header">
            <h3>Shopping Assistant</h3>
            <button onClick={() => setIsOpen(false)} style={{color: 'white', fontSize: '1.5rem'}}>&times;</button>
          </div>

          <div className="ai-chat-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`message ${msg.type}`}>
                {msg.text}
                {msg.recommendations && (
                  <div className="recommendation-cards">
                    {msg.recommendations.map((prod, index) => (
                      <Link key={prod._id} to={`/product/${prod._id}`} className="mini-product-card" onClick={() => setIsOpen(false)}>
                        <img src={getImageUrl(prod.image)} alt={prod.title} className="mini-product-img" />
                        <div className="mini-product-info">
                          <div className="card-top-row">
                            <span className={`rank-badge rank-${index}`}>
                              {index === 0 ? "🏆 Best Match" : index === 1 ? "🥈 Great Choice" : "🥉 Recommended"}
                            </span>
                            <span className="match-score">{prod.matchScore}% Match</span>
                          </div>
                          <h4>{prod.title}</h4>
                          <p className="price">{prod.price}</p>
                          <div className="match-reason">{prod.matchReason}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <div className="ai-chat-input-area">
            <input 
              type="text" 
              placeholder="Ask me anything..." 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            />
            <button className="send-btn" onClick={handleSend}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIAssistant;
