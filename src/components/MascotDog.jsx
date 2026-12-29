import React from 'react';

/**
 * Animated cozy café white-puppy mascot ("旺仔 / Wangzai") with Duolingo-like expressive moods:
 * mood: 'idle' | 'listening' | 'happy' | 'nudge' | 'party'
 */
export default function MascotDog({ mood = 'idle', speech = '', compact = false }) {
  const isHappy = mood === 'happy' || mood === 'party';
  const isNudge = mood === 'nudge';
  const isListening = mood === 'listening';

  return (
    <div className={`mascot-row ${compact ? 'compact' : ''}`}>
      <div className={`mascot-avatar mood-${mood}`} aria-hidden="true">
        <svg viewBox="0 0 120 120" width={compact ? 56 : 74} height={compact ? 56 : 74}>
          {/* Soft warm halo */}
          <circle cx="60" cy="64" r="48" fill={isHappy ? '#E8F5EC' : '#FBE9DC'} />

          {/* Party sparkles */}
          {mood === 'party' && (
            <g className="mascot-sparkles">
              <text x="10" y="28" fontSize="16">✨</text>
              <text x="92" y="26" fontSize="16">🎉</text>
            </g>
          )}
          {mood === 'happy' && (
            <text x="90" y="28" fontSize="15" className="mascot-sparkles">⭐</text>
          )}

          {/* Floppy ears */}
          <ellipse
            cx="28"
            cy={isHappy ? '44' : '50'}
            rx="14"
            ry="22"
            transform={isHappy ? 'rotate(-28 28 44)' : 'rotate(-16 28 50)'}
            fill="#EFE3D5"
            stroke="#C9B29B"
            strokeWidth="2.5"
          />
          <ellipse
            cx="92"
            cy={isHappy ? '44' : '50'}
            rx="14"
            ry="22"
            transform={isHappy ? 'rotate(28 92 44)' : 'rotate(16 92 50)'}
            fill="#EFE3D5"
            stroke="#C9B29B"
            strokeWidth="2.5"
          />

          {/* Fluffy white puppy head */}
          <ellipse
            cx="60"
            cy="64"
            rx="36"
            ry="33"
            fill="#FFFDF9"
            stroke="#D6C2AE"
            strokeWidth="2.5"
          />

          {/* Cozy little tuft on top */}
          <path
            d="M52 32 Q60 22 66 32 Q71 25 74 34"
            fill="#FFFDF9"
            stroke="#D6C2AE"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Warm apricot scarf */}
          <path
            d="M34 89 Q60 99 86 89 L82 101 Q60 108 38 101 Z"
            fill="#E3895F"
          />
          <circle cx="60" cy="98" r="5" fill="#FBE9DC" />

          {/* Rosy cheeks */}
          <ellipse cx="38" cy="69" rx="6.5" ry="4" fill="#F6B59C" opacity="0.65" />
          <ellipse cx="82" cy="69" rx="6.5" ry="4" fill="#F6B59C" opacity="0.65" />

          {/* Expressive eyes */}
          {isHappy ? (
            <>
              <path d="M40 59 Q46 52 52 59" fill="none" stroke="#3B2D24" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M68 59 Q74 52 80 59" fill="none" stroke="#3B2D24" strokeWidth="3.2" strokeLinecap="round" />
            </>
          ) : isNudge ? (
            <>
              <circle cx="46" cy="58" r="4.5" fill="#3B2D24" />
              <circle cx="44.5" cy="56.5" r="1.5" fill="#FFF" />
              <path d="M68 58 Q74 54 80 58" fill="none" stroke="#3B2D24" strokeWidth="3" strokeLinecap="round" />
            </>
          ) : (
            <g className="mascot-eyes">
              <circle cx="46" cy="58" r="4.8" fill="#3B2D24" />
              <circle cx="44.4" cy="56.4" r="1.6" fill="#FFF" />
              <circle cx="74" cy="58" r="4.8" fill="#3B2D24" />
              <circle cx="72.4" cy="56.4" r="1.6" fill="#FFF" />
            </g>
          )}

          {/* Cute dark cocoa nose */}
          <ellipse cx="60" cy="66" rx="5.2" ry="3.8" fill="#4A362A" />

          {/* Expressive mouth */}
          {isHappy ? (
            <>
              <path d="M51 73 Q60 83 69 73" fill="#F4978E" stroke="#4A362A" strokeWidth="2.4" strokeLinecap="round" />
            </>
          ) : isNudge ? (
            <>
              <path d="M53 74 Q60 77 67 74" fill="none" stroke="#4A362A" strokeWidth="2.4" strokeLinecap="round" />
              <ellipse cx="64" cy="78" rx="3.4" ry="4" fill="#F4978E" />
            </>
          ) : (
            <path d="M52 73 Q56 77 60 73 Q64 77 68 73" fill="none" stroke="#4A362A" strokeWidth="2.4" strokeLinecap="round" />
          )}

          {/* Listening headphones / music note cue */}
          {isListening && (
            <text x="89" y="34" fontSize="16" className="mascot-sparkles">🎵</text>
          )}
        </svg>
      </div>

      {speech && (
        <div className={`mascot-bubble mood-${mood}`}>
          {speech}
        </div>
      )}
    </div>
  );
}
