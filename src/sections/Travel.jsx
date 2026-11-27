import { IdiomCard } from '../components/IdiomCard';

export function Travel() {
  const items = [
    { enId: 'Break the ice', pt: 'lime-500', meaning: 'Start a trip or begin travel plans', example: '"We\'re breaking the ice for our vacation."' },
    { enId: 'Hit the road', pt: 'lime-500', meaning: 'Start traveling', example: '"We hit the road at dawn."' },
    { enId: 'Off the beaten path', pt: 'lime-500', meaning: 'Travel away from usual routes', example: '"We like to travel off the beaten path."' },
    { enId: 'Live out of a suitcase', pt: 'rose-500', meaning: 'Travel light', example: '"For camping, travel light."' },
    { enId: 'Catch the red-eye', pt: 'lime-500', meaning: 'Flight at night', example: '"I caught the red-eye flight to London."' },
    { enId: 'By the book', pt: 'green-500', meaning: 'Follow rules strictly', example: '"Our accountant does everything by the book."' },
    { enId: 'Ballpark figure', pt: 'yellow-400', meaning: 'Rough estimate', example: '"Can you give me a ballpark figure?"' },
    { enId: 'Get away from it all', pt: 'lime-500', meaning: 'Escape daily routine', example: '"We need to get away from it all."' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6 w-full max-w-6xl mx-auto">
      {items.map((item, i) => (
        <IdiomCard key={i} enId={item.enId} pt={item.pt} meaning={item.meaning} example={item.example} />
      ))}
    </div>
  );
}
