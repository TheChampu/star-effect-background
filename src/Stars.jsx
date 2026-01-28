import React, { useRef, useEffect } from 'react';

const Stars = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    
    let opacity = 0.5; 
    let targetOpacity = 0.8;
    let stars = [];
    let shootingStars = [];

    const STAR_COUNT = 30;
    // Positive VX moves right, Negative VY moves up
    const VX = 0.1; 
    const VY = -0.1; 

    const createStar = (isInitial = false) => {
      return {
        // If initial, scatter anywhere. If new, spawn at left or bottom edges.
        x: isInitial ? Math.random() * canvas.width : (Math.random() > 0.2 ? -10 : Math.random() * canvas.width),
        y: isInitial ? Math.random() * canvas.height : (Math.random() > 0.2 ? canvas.height + 10 : Math.random() * canvas.height),
        size: Math.random() * 1.8 + 0.2,
        blinkSpeed: 0.005 + Math.random() * 0.01,
        starOpacity: Math.random(),
      };
    };

    const initCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      stars = [];
      for (let i = 0; i < STAR_COUNT; i++) {
        stars.push(createStar(true));
      }
    };

    const createShootingStar = () => {
      if (Math.random() > 0.99 && targetOpacity > 0.2) {
        // Random angle between -30 and 60 degrees (converted to radians)
        // Negative angles go down-left, positive go down-right
        const angle = (Math.random() * 90 - 30) * (Math.PI / 180);
        const speed = Math.random() * 0 + 0.2; // Slower: 1.5 to 2.5
        
        shootingStars.push({
          x: Math.random() * canvas.width * 2, // Random horizontal position
          y: Math.random() * canvas.height * 2, // Upper 30% of screen
          len: Math.random() * 80 + 60,
          speed: speed,
          angle: angle,
          vx: Math.sin(angle) * speed,
          vy: Math.cos(angle) * speed,
          opacity: 0.9,
        });
      }
    };

    const draw = () => {
      ctx.fillStyle = 'black';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Smooth Fade Logic
      if (opacity < targetOpacity) opacity += 0.015;
      if (opacity > targetOpacity) opacity -= 0.015;

      // 1. Draw Diagonal Stars
      stars.forEach((star) => {
        star.x += VX;
        star.y += VY;

        // Reset stars when they leave the upper-right bounds
        if (star.x > canvas.width || star.y < 0) {
          Object.assign(star, createStar(false));
          // Ensure they start from the opposite side (bottom or left)
          if (Math.random() > 0.5) {
            star.x = -5;
            star.y = Math.random() * canvas.height;
          } else {
            star.x = Math.random() * canvas.width;
            star.y = canvas.height + 5;
          }
        }

        // Blinking
        star.starOpacity += star.blinkSpeed;
        if (star.starOpacity > 1 || star.starOpacity < 0) star.blinkSpeed = -star.blinkSpeed;

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.starOpacity * opacity})`;
        ctx.fill();
      });

      // 2. Draw Shooting Stars (Lower-Left to Upper-Right)
      createShootingStar();
      shootingStars.forEach((ss, index) => {
        ss.x += ss.speed;
        ss.y -= ss.speed;
        ss.opacity -= 0.010;

        if (ss.opacity <= 0) {
          shootingStars.splice(index, 1);
        } else {
          // Draw tapered shooting star (wide head, narrow tail)
          const headWidth = 1.2; // Width at the head
          const tailWidth = 0.5;  // Width at the tail
          
          // Head position (current position)
          const headX = ss.x;
          const headY = ss.y;
          
          // Tail position (trailing behind)
          const tailX = ss.x - ss.len;
          const tailY = ss.y + ss.len;
          
          // Calculate perpendicular offset for width
          // Direction vector is normalized diagonal
          const dx = headX - tailX;
          const dy = headY - tailY;
          const len = Math.sqrt(dx * dx + dy * dy);
          const perpX = -dy / len; // Perpendicular X
          const perpY = dx / len;  // Perpendicular Y
          
          // Create gradient from head to tail
          const gradient = ctx.createLinearGradient(headX, headY, tailX, tailY);
          gradient.addColorStop(0, `rgba(255, 255, 255, ${ss.opacity * opacity})`);
          gradient.addColorStop(0.7, `rgba(255, 255, 255, ${ss.opacity * opacity * 0.5})`);
          gradient.addColorStop(1, `rgba(255, 255, 255, 0)`);
          
          // Draw tapered shape
          ctx.beginPath();
          // Top edge of head
          ctx.moveTo(headX + perpX * headWidth, headY + perpY * headWidth);
          // Top edge to tail
          ctx.lineTo(tailX + perpX * tailWidth, tailY + perpY * tailWidth);
          // Tail tip
          ctx.lineTo(tailX, tailY);
          // Bottom edge from tail
          ctx.lineTo(tailX - perpX * tailWidth, tailY - perpY * tailWidth);
          // Bottom edge to head
          ctx.lineTo(headX - perpX * headWidth, headY - perpY * headWidth);
          ctx.closePath();
          
          ctx.fillStyle = gradient;
          ctx.fill();
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    const handleClick = () => {
      targetOpacity = 0;
      const delay = Math.floor(Math.random() * 5000) + 5000;
      setTimeout(() => { targetOpacity = 1; }, delay);
    };

    initCanvas();
    draw();

    window.addEventListener('click', handleClick);
    window.addEventListener('resize', initCanvas);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('click', handleClick);
      window.removeEventListener('resize', initCanvas);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed top-0 left-0 -z-10 bg-black" />;
};

export default Stars;