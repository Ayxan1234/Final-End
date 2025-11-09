import React, { useState, useRef, useEffect } from "react";
import "./carxpage.css";

const CarxPage = () => {
  const segments = [
    { label: "Endirim 10%", color: "#000000ff", code: "BEAUTY10" },
    { label: "Endirim 20%", color: "#ffffffff", code: "BEAUTY20" },
    { label: "Endirim 30%", color: "#000000ff", code: "VIP30" },
    { label: "Endirim 40%", color: "#ffffffff", code: "GOLD40" },
    { label: "Endirim 50%", color: "#000000ff", code: "DIAMOND50" },
    { label: "Endirim 60%", color: "#ffffffff", code: "MASTER60" },
  ];

  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const wheelRef = useRef(null);

  const hasSpun = localStorage.getItem("hasSpun");
  const user = localStorage.getItem("user");

  const spin = () => {
    if (!user) {
      alert("Fırlatmaq üçün qeydiyyatdan keçin!");
      return;
    }

    if (hasSpun) {
      alert("Siz artıq carxı fırlatdınız!");
      return;
    }

    setSpinning(true);

    const fullSpins = Math.floor(Math.random() * 3) + 4; 
    const randomOffset = Math.random() * 360;
    const final = fullSpins * 360 + randomOffset;

    setRotation(final);
    localStorage.setItem("hasSpun", "true"); 
  };

  const handleTransitionEnd = () => {
    const normalized = ((rotation % 360) + 360) % 360;
    const angleFromTop = (360 - normalized + 30) % 360;
    const index =
      Math.floor(angleFromTop / (360 / segments.length)) % segments.length;

    const prize = segments[index];
    alert(`🎉 Təbriklər! Bu promo kodu qazandınız: ${prize.code}`);

    if (wheelRef.current) {
      wheelRef.current.style.transition = "transform 0.1s";
      wheelRef.current.style.transform = `rotate(${rotation + 5}deg)`;
      setTimeout(() => {
        wheelRef.current.style.transform = `rotate(${rotation}deg)`;
      }, 100);
    }

    setTimeout(() => {
      setSpinning(false);
      setRotation(0);
    }, 700);
  };

  return (
    <div className="card-page">
      <div className="card-container">
        <h2 className="card-header">🎡 Promo Carx</h2>

        <div className="wheel-wrapper">
          <div className="pointer">▲</div>
          <div
            ref={wheelRef}
            onTransitionEnd={handleTransitionEnd}
            className={`wheel ${spinning ? "spinning" : ""}`}
            style={{
              transform: `rotate(${rotation}deg)`,
              background: `conic-gradient(from 30deg, ${segments
                .map(
                  (s, i) =>
                    `${s.color} ${(i * 100) / segments.length}% ${
                      ((i + 1) * 100) / segments.length
                    }%`
                )
                .join(", ")})`,
              transition: spinning ? "transform 4s ease-out" : "none",
            }}
          >
            <div className="wheel-center">PROMO</div>
            {segments.map((seg, i) => {
              const angle = (i * 360) / segments.length;
              return (
                <div
                  key={i}
                  className="wheel-label"
                  style={{
                    transform: `rotate(${angle}deg) translate(0, -85px) rotate(-${angle}deg)`,
                  }}
                >
                  {seg.label}
                </div>
              );
            })}
          </div>
        </div>

        <button onClick={spin} className="spin-btn" disabled={spinning || hasSpun}>
          {spinning ? "Fırlanır..." : "Fırla"}
        </button>

        <p className="card-tip">
          Kliklə və hansı endirimi qazandığını öyrən!
        </p>
      </div>
    </div>
  );
};

export default CarxPage;
