'use client';

import { useState, useEffect } from 'react';

const STORAGE_KEY = 'fino-burger-loaded';
const BRAND_PRIMARY = '#E63946';
const TOTAL_DURATION = 2500;
const EXIT_DURATION = 600;

export function InitialLoader() {
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY)) return;

    setVisible(true);

    const exitTimer = setTimeout(() => {
      setExiting(true);
    }, TOTAL_DURATION);

    const unmountTimer = setTimeout(() => {
      sessionStorage.setItem(STORAGE_KEY, '1');
      setVisible(false);
    }, TOTAL_DURATION + EXIT_DURATION);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(unmountTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <>
      <style>{`
        @keyframes fl-letterReveal {
          0% {
            clip-path: inset(0 100% 0 0);
            opacity: 0;
          }
          40% {
            opacity: 1;
          }
          100% {
            clip-path: inset(0 0 0 0);
            opacity: 1;
          }
        }

        @keyframes fl-letterGlow {
          0%, 100% {
            text-shadow: 0 0 0 transparent;
          }
          50% {
            text-shadow:
              0 0 40px ${BRAND_PRIMARY}66,
              0 0 80px ${BRAND_PRIMARY}33;
          }
        }

        @keyframes fl-slideUp {
          0% {
            transform: translateY(30px);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes fl-barFill {
          0% {
            transform: scaleX(0);
          }
          100% {
            transform: scaleX(1);
          }
        }

        @keyframes fl-barGlow {
          0%, 100% {
            box-shadow: 0 0 8px ${BRAND_PRIMARY}44;
          }
          50% {
            box-shadow: 0 0 20px ${BRAND_PRIMARY}88;
          }
        }

        @keyframes fl-exitSlide {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(-100%);
          }
        }

        @keyframes fl-grain {
          0%, 100% { transform: translate(0, 0); }
          10% { transform: translate(-5%, -10%); }
          20% { transform: translate(-15%, 5%); }
          30% { transform: translate(7%, -25%); }
          40% { transform: translate(-5%, 25%); }
          50% { transform: translate(-15%, 10%); }
          60% { transform: translate(15%, 0%); }
          70% { transform: translate(0%, 15%); }
          80% { transform: translate(3%, 35%); }
          90% { transform: translate(-10%, 10%); }
        }

        .fl-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: #0a0a0a;
          overflow: hidden;
        }

        .fl-overlay--exit {
          animation: fl-exitSlide ${EXIT_DURATION}ms cubic-bezier(0.76, 0, 0.24, 1) forwards;
        }

        .fl-overlay::before {
          content: '';
          position: absolute;
          inset: -50%;
          width: 200%;
          height: 200%;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
          animation: fl-grain 8s steps(10) infinite;
          pointer-events: none;
          opacity: 0.4;
        }

        .fl-content {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
        }

        .fl-fino {
          font-family: var(--font-display), serif;
          font-size: clamp(4rem, 12vw, 8rem);
          font-weight: 900;
          letter-spacing: 0.2em;
          color: #fafafa;
          display: flex;
          gap: 0;
          line-height: 1;
        }

        .fl-fino-letter {
          display: inline-block;
          animation:
            fl-letterReveal 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards,
            fl-letterGlow 2s ease-in-out 0.8s 1;
          opacity: 0;
          clip-path: inset(0 100% 0 0);
        }

        .fl-fino-letter:nth-child(1) { animation-delay: 0.1s, 0.8s; }
        .fl-fino-letter:nth-child(2) { animation-delay: 0.2s, 0.9s; }
        .fl-fino-letter:nth-child(3) { animation-delay: 0.3s, 1.0s; }
        .fl-fino-letter:nth-child(4) { animation-delay: 0.4s, 1.1s; }

        .fl-burger {
          font-family: var(--font-display), serif;
          font-size: clamp(1.2rem, 4vw, 2.2rem);
          font-weight: 700;
          letter-spacing: 0.5em;
          color: ${BRAND_PRIMARY};
          opacity: 0;
          transform: translateY(30px);
          animation: fl-slideUp 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.7s forwards;
        }

        .fl-bar-track {
          width: clamp(120px, 30vw, 220px);
          height: 2px;
          background: #fafafa15;
          border-radius: 2px;
          margin-top: 32px;
          overflow: hidden;
          opacity: 0;
          animation: fl-slideUp 0.4s ease 0.9s forwards;
        }

        .fl-bar-fill {
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, ${BRAND_PRIMARY}, ${BRAND_PRIMARY}cc);
          border-radius: 2px;
          transform-origin: left;
          transform: scaleX(0);
          animation:
            fl-barFill 1.4s cubic-bezier(0.4, 0, 0.2, 1) 1.0s forwards,
            fl-barGlow 1.4s ease-in-out 1.0s forwards;
        }

        .fl-accent-line {
          position: absolute;
          bottom: -8px;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 1px;
          background: ${BRAND_PRIMARY}44;
          animation: fl-lineExpand 0.8s ease 0.6s forwards;
        }

        @keyframes fl-lineExpand {
          to { width: 110%; }
        }
      `}</style>

      <div className={`fl-overlay ${exiting ? 'fl-overlay--exit' : ''}`}>
        <div className="fl-content">
          <div className="fl-fino">
            <span className="fl-fino-letter">F</span>
            <span className="fl-fino-letter">I</span>
            <span className="fl-fino-letter">N</span>
            <span className="fl-fino-letter">O</span>
          </div>
          <div className="fl-burger">BURGER</div>
          <div className="fl-accent-line" />
        </div>
        <div className="fl-bar-track">
          <div className="fl-bar-fill" />
        </div>
      </div>
    </>
  );
}
