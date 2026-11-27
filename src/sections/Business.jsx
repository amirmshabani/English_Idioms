import { IdiomCard } from '../components/IdiomCard';

export function Business() {
  const items = [
    { enId: 'Break the ice', pt: 'amber-500', meaning: 'Start conversations or create intimacy', example: '"A joke can break the ice."' },
    { enId: 'Piece of cake', pt: 'amber-400', meaning: 'Very easy and simple work', example: '"The test was a piece of cake."' },
    { enId: 'Give me some sugar', pt: 'rose-500', meaning: 'Ask for love/sweetness', example: '"Give me some sugar, honey."' },
    { enId: 'Hit the sack', pt: 'blue-500', meaning: 'Go to bed', example: '"I\'m tired. I\'ll hit the sack."' },
    { enId: 'Out of date', pt: 'amber-500', meaning: 'No longer current', example: '"He is out of date."' },
    { enId: 'Head over heels', pt: 'rose-500', meaning: 'Deeply in love', example: '"He is head over heels in love."' },
    { enId: 'Cutting-edge', pt: 'green-500', meaning: 'Very new and cutting edge', example: '"This phone has a cutting-edge camera."' },
    { enId: 'Back to the drawing board', pt: 'lime-500', meaning: 'Start over after failure', example: '"The plan failed — back to the drawing board."' },
    { enId: 'Learn the ropes', pt: 'yellow-400', meaning: 'Get to know the job', example: '"We need to learn the ropes first."' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6 w-full max-w-6xl mx-auto">
      {items.map((item, i) => (
        <IdiomCard key={i} enId={item.enId} pt={item.pt} meaning={item.meaning} example={item.example} />
      ))}
    </div>
  );
}
