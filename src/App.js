import React, { useState, useEffect } from 'react';
import { Heart, Gift, Scan, MoveLeft, Smile, MapPin, Briefcase, CloudRain } from 'lucide-react';
import './App.css';

// --- Configuration: Change text/images here ---
const CONFIG = {
  couplePhoto: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1000&auto=format&fit=crop", // Replace with your photo URL
  letterTitle: "For my Cutiepie :)",
  letterContent: `I hope this year brings you calm mornings, peaceful nights, and little moments that make you smile without any reason. 
  
  No matter what this year holds for you, I hope you always feel supported, valued, and understood.
  
  May every challenge turn into strength. Happy New Year 2026! ❤️`
};

function App() {
  const [stage, setStage] = useState(0); // 0: Chat, 1: Loading, 2: Distractions, 3: Ticket, 4: Photo, 5: Letter

  // Stage 0: Chat Logic
  const handleScan = () => setStage(1);

  // Stage 1: Auto transition after loading
  useEffect(() => {
    if (stage === 1) {
      const timer = setTimeout(() => setStage(2), 3000);
      return () => clearTimeout(timer);
    }
  }, [stage]);

  return (
    <div className="container">
      {stage === 0 && <ChatScreen onScan={handleScan} />}
      {stage === 1 && <LoadingScreen />}
      {stage === 2 && <DistractionGame onComplete={() => setStage(3)} />}
      {stage === 3 && <GoldenTicket onClaim={() => setStage(4)} />}
      {stage === 4 && <PhotoMemory onNext={() => setStage(5)} />}
      {stage === 5 && <LetterCard />}
    </div>
  );
}

/* --- STAGE 0: CHAT SCREEN --- */
const ChatScreen = ({ onScan }) => {
  return (
    <>
      <div className="chat-header">
        <div style={{width: 35, height: 35, borderRadius: '50%', background: '#ccc'}}></div>
        <div>
          <h4 style={{margin:0}}>My ❤️</h4>
          <span style={{fontSize: 12, opacity: 0.7}}>Online</span>
        </div>
      </div>
      <div className="chat-area">
        <div className="message received">
          It's New Year... where's my gift?? 👀
        </div>
        <div className="message sent">
          I have a little surprise for you ✨
        </div>
        <div className="qr-container" onClick={onScan}>
          <div className="qr-image" style={{display:'flex', alignItems:'center', justifyContent:'center'}}>
             <Scan size={60} color="#333" />
          </div>
          <p style={{margin: '5px 0', color: '#e91e63', fontWeight: 'bold'}}>Scan Me</p>
        </div>
      </div>
    </>
  );
};

/* --- STAGE 1: LOADING --- */
const LoadingScreen = () => {
  return (
    <div className="loading-screen">
      <h2>A little surprise for you</h2>
      <p style={{opacity: 0.7}}>Before this year begins</p>
      <div className="heart-loader">
        <Heart fill="#e91e63" />
      </div>
      <p style={{fontSize: 12, marginTop: 20}}>Tap and hold...</p>
    </div>
  );
};

/* --- STAGE 2: REMOVE DISTRACTIONS --- */
const DistractionGame = ({ onComplete }) => {
  const [cards, setCards] = useState([
    { id: 1, text: "Work", icon: <Briefcase />, x: -50, y: -60, color: '#FFB7B2' },
    { id: 2, text: "Bad Days", icon: <CloudRain />, x: 60, y: -40, color: '#FFDAC1' },
    { id: 3, text: "Stress", icon: <MoveLeft />, x: -40, y: 70, color: '#E2F0CB' },
    { id: 4, text: "Distance", icon: <MapPin />, x: 60, y: 60, color: '#B5EAD7' },
  ]);

  const removeCard = (id) => {
    setCards(cards.filter(c => c.id !== id));
  };

  return (
    <div className="loading-screen">
      <h2>Something is waiting for you</h2>
      <p style={{opacity: 0.7}}>Move the little distractions aside</p>
      
      <div className="game-area">
        {/* The Gift underneath */}
        <div className="gift-box" onClick={() => cards.length === 0 && onComplete()}>
          <Gift size={80} />
          {cards.length === 0 && <p style={{fontSize:14, marginTop: 10}}>Tap to Open</p>}
        </div>

        {/* The Distractions */}
        {cards.map((card) => (
          <div 
            key={card.id} 
            className="distraction-card"
            style={{ 
              top: '50%', left: '50%', 
              marginTop: card.y, marginLeft: card.x,
              background: card.color,
              transform: 'translate(-50%, -50%)' 
            }}
            onClick={() => removeCard(card.id)}
          >
            {card.icon}
            <span style={{fontSize: 12, marginTop: 5}}>{card.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* --- STAGE 3: GOLDEN TICKET --- */
const GoldenTicket = ({ onClaim }) => {
  return (
    <div className="loading-screen">
      <div className="ticket-container">
        <div style={{border: '1px solid #333', padding: 15, borderRadius: 10}}>
          <h1 style={{fontFamily: 'serif', margin: '10px 0'}}>GOLDEN TICKET</h1>
          <p style={{fontSize: 10, letterSpacing: 2}}>VALID FOR EVERY DAY AHEAD</p>
          <hr style={{borderColor: '#333', margin: '15px 0'}} />
          <h3 style={{fontFamily: 'Dancing Script', fontSize: 28}}>"Unlimited Love & Smiles"</h3>
          <p style={{fontSize: 10, marginTop: 15}}>No expiration date</p>
        </div>
      </div>
      <button 
        onClick={onClaim}
        style={{
          marginTop: 30, padding: '15px 40px', 
          background: '#e91e63', color: 'white', 
          border: 'none', borderRadius: 30, fontSize: 16, fontWeight: 'bold'
        }}
      >
        CLAIM TICKET
      </button>
    </div>
  );
};

/* --- STAGE 4: PHOTO MEMORY --- */
const PhotoMemory = ({ onNext }) => {
  return (
    <div className="loading-screen" onClick={onNext}>
      <h2>Some moments from this year</h2>
      <p style={{marginBottom: 30, opacity: 0.7}}>Tap the photo to continue</p>
      
      <div className="photo-frame">
        <img src={CONFIG.couplePhoto} alt="Us" className="photo-img" />
        <p style={{color: '#333', marginTop: 15, fontFamily: 'Dancing Script', fontSize: 24}}>Just you and me ❤️</p>
      </div>
    </div>
  );
};

/* --- STAGE 5: LETTER CARD --- */
const LetterCard = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="loading-screen">
      <h2 style={{marginBottom: 10}}>{CONFIG.letterTitle}</h2>
      <p style={{marginBottom: 30, opacity: 0.7}}>Tap the card to read</p>

      <div className="book-wrapper" onClick={() => setIsOpen(!isOpen)}>
        <div className={`card-3d ${isOpen ? 'flipped' : ''}`}>
          
          {/* Front of Card */}
          <div className="card-front">
             <h1 style={{color: '#e91e63', textAlign: 'center'}}>HAPPY<br/>NEW YEAR<br/>2026</h1>
             <Smile size={50} color="#e91e63" style={{marginTop: 20}} />
          </div>

          {/* Back of Card (Inside Message) */}
          <div className="card-back">
            <p style={{
              whiteSpace: 'pre-line', 
              textAlign: 'left', 
              lineHeight: 1.6, 
              fontFamily: 'Dancing Script', 
              fontSize: 22
            }}>
              {CONFIG.letterContent}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;