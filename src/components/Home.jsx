import React, { useEffect, useRef, useState, useMemo } from 'react';
import '../assets/style/style.css';
const Home = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [clickedCard, setClickedCard] = useState(null);
  const containerRef = useRef(null);
  const isPausedRef = useRef(false);
  const lastTimeRef = useRef(0);
  const requestRef = useRef(null);
  const cards = [
    { name: 'Facebook', color: '#5ae545ff', icon: 'fab fa-facebook-f' },
    { name: 'Twitter', color: '#5194bdff', icon: 'fab fa-twitter' },
    { name: 'Instagram', color: '#e1306c', icon: 'fab fa-instagram' },
    { name: 'LinkedIn', color: '#0077b5', icon: 'fab fa-linkedin-in' },
    { name: 'YouTube', color: '#ff0000', icon: 'fab fa-youtube' },
  ];
  const bgIcons = useMemo(() => {
    const bgIconClasses = [
      'fab fa-facebook-f',
      'fab fa-twitter',
      'fab fa-instagram',
      'fab fa-linkedin-in',
      'fab fa-youtube',
    ];
    // Generate 20 floating background icons
    return Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      icon: bgIconClasses[i % bgIconClasses.length],
      size: Math.floor(Math.random() * 40) + 20, // Size between 20px and 60px
      left: Math.floor(Math.random() * 100), // Left position percentage
      top: Math.floor(Math.random() * 100), // Top position percentage
      duration: Math.floor(Math.random() * 15) + 15, // Animation duration 15s-30s
      delay: Math.floor(Math.random() * 5), // Animation delay 0-5s
    }));
  }, []);
  useEffect(() => {
    const animationInterval = 2500;
    let observerActivated = false;
    let observer;
    const animateCards = (time) => {
      if (!isPausedRef.current) {
        if (!lastTimeRef.current) lastTimeRef.current = time;
        const deltaTime = time - lastTimeRef.current;
        if (deltaTime >= animationInterval) {
          setActiveIndex((prevIndex) => (prevIndex + 1) % cards.length);
          lastTimeRef.current = time;
        }
      } else {
        lastTimeRef.current = time;
      }
      requestRef.current = requestAnimationFrame(animateCards);
    };
    if (containerRef.current) {
      observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !observerActivated) {
            observerActivated = true;
            requestRef.current = requestAnimationFrame(animateCards);
            obs.disconnect();
          }
        });
      }, { root: null, rootMargin: '0px', threshold: 0.2 });
      observer.observe(containerRef.current);
    } else {
      requestRef.current = requestAnimationFrame(animateCards);
    }
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      if (observer) observer.disconnect();
    };
  }, [cards.length]);
  const handleMouseEnter = (index) => {
    isPausedRef.current = true;
    setActiveIndex(index);
  };
  const handleMouseLeave = (index) => {
    isPausedRef.current = false;
    // Set active to the next card to pick up smoothly
    setActiveIndex((index + 1) % cards.length);
    lastTimeRef.current = performance.now();
  };
  const handleCardClick = (index, color) => {
    if (clickedCard === index) {
      setClickedCard(null);
    } else {
      setClickedCard(index);
    }
  };
  return (
    <>
      <div className="bg-animation-container">
        {bgIcons.map((item) => (
          <i
            key={item.id}
            className={`${item.icon} bg-icon`}
            style={{
              fontSize: `${item.size}px`,
              left: `${item.left}%`,
              top: `${item.top}%`,
              animationDuration: `${item.duration}s`,
              animationDelay: `${item.delay}s`,
            }}
          ></i>
        ))}
      </div>
      <section className="social-container" ref={containerRef}>
        {cards.map((card, index) => {
          const isActive = activeIndex === index || clickedCard === index;
          const isClicked = clickedCard === index;
          return (
            <div
              key={card.name}
              className={`card ${isActive ? 'active' : ''} ${isClicked ? 'clicked' : ''}`}
              style={{ '--clr': card.color }}
              data-platform={card.name}
              onMouseEnter={() => handleMouseEnter(index)}
              onMouseLeave={() => handleMouseLeave(index)}
              onClick={() => handleCardClick(index, card.color)}
            >
              <div className="layers">
                <div className="layer"></div>
                <div className="layer"></div>
                <div className="layer"></div>
                <div className="layer"></div>
                <div className="layer main">
                  <i className={card.icon}></i>
                </div>
              </div>
              <div className="platform-name">{card.name}</div>
            </div>
          );
        })}
      </section>
    </>
  );
};
export default Home;
