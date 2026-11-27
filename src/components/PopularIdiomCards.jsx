import { IdiomCard } from './IdiomCard';

export function PopularIdiomCards() {
  const popular = [
    { enId: 'Break the ice', pt: 'شکل کردن یخ', meaning: 'Start a conversation or create intimacy', example: '"A joke can break the ice."' },
    { enId: 'Piece of cake', pt: 'چون آب خوردن', meaning: 'Very easy and simple work', example: '"The test was a piece of cake."' },
    { enId: 'Give me some sugar', pt: 'به من یک بوسه بده', meaning: 'Ask for love/sweetness', example: '"Give me some sugar, honey."' },
    { enId: 'Hit the sack', pt: 'رفتن به تختخواب', meaning: 'Go to bed', example: '"I\'m tired. I\'ll hit the sack."' },
    { enId: 'Out of date', pt: 'خارج از تاریخ', meaning: 'No longer current', example: '"He is out of date.'"' },
    { enId: 'Head over heels', pt: 'به شدت عاشق شدن', meaning: 'Deeply in love', example: '"He is head over heels in love."' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {popular.map((item, idx) => (
        <IdiomCard key={idx} enId={item.enId} pt={item.pt} meaning={item.meaning} example={item.example} onFlip={() => {} } />
      ))}
    </div>
  );
}
