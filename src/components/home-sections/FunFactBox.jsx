import React, { useState } from 'react';

const funFacts = [
  "70% of customers make decisions based on a website’s first impression.",
  "Landing pages with testimonials convert 34% better.",
  "Color psychology can boost sales by up to 24%.",
  "Fast-loading websites have 2x more conversions.",
  "Using videos on landing pages can increase conversion by 80%."
];

export const FunFactBox = () => {
  const [fact, setFact] = useState(funFacts[0]);

  const showAnotherFact = () => {
    const randomFact = funFacts[Math.floor(Math.random() * funFacts.length)];
    setFact(randomFact);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-orange-50 rounded-2xl shadow-md text-center space-y-4 animate-fade-in">
      <h3 className="text-2xl font-bold text-orange-600">💡 Did You Know?</h3>
      <p className="text-lg text-gray-700">{fact}</p>
      <button
        onClick={showAnotherFact}
        className="mt-4 px-6 py-2 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition"
      >
        Show Another Fact
      </button>
    </div>
  );
};
