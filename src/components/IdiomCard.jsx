import { useState } from 'react';

export function IdiomCard({ enId, pt, meaning, example }) {
  const [flipped, setFlipped] = useState(false);

  const handleFlip = () => setFlipped(!flipped);

  return (
    <div className="w-full max-w-xs bg-white shadow-lg rounded-2xl overflow-hidden hover:scale-105 transition-transform duration-300">
      <div className="flip h-48" role="button" tabindex="0" onClick={handleFlip}>
        <div className="flip-inner relative w-full h-full">
          <div className="flip-front absolute w-full h-full bg-white shadow-lg rounded-xl flex flex-col items-center justify-center p-4 text-base font-bold text-center leading-tight text-gray-800">
            {enId}
          </div>
          <div className="flip-back absolute w-full h-full bg-{pt} text-white shadow-lg rounded-xl flex flex-col items-center justify-center p-3 rtl">
            <p className="font-semibold text-lg mb-1">{pt}</p>
            <p className="text-xs mb-1 opacity-90">{meaning}</p>
            <p className="text-[11px] leading-tight mt-1 italic opacity-95">Example: "{example}."</p>
          </div>
        </div>
      </div>
      <div className="flex justify-center mt-2">
        <button onClick={() => handleFlip('speak')} className="bg-yellow-400 text-black px-3 py-1 rounded text-xs font-semibold hover:bg-yellow-500 transition-colors">🔊 تلفظ</button>
      </div>
    </div>
  );
}
