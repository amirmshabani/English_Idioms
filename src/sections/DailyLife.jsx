import { IdiomCard } from '../components/IdiomCard';

export function DailyLife() {
  const items = [
    { enId: 'Break the ice', pt: 'blue-500', meaning: 'Start a conversation or create intimacy', example: '"A joke can break the ice."' },
    { enId: 'Hit the sack', pt: 'blue-500', meaning: 'Go to bed', example: '"I\'m tired. I\'ll hit the sack."' },
    { enId: 'Under the weather', pt: 'red-500', meaning: 'Feeling unwell', example: '"I feel under the weather today."' },
    { enId: 'Cost an arm and a leg', pt: 'red-500', meaning: 'Very expensive', example: '"That car costs an arm and a leg."' },
    { enId: 'Call it a day', pt: 'gray-500', meaning: 'End the workday', example: '"Let\'s call it a day."' },
    { enId: 'Burn the midnight oil', pt: 'indigo-500', meaning: 'Work late into the night', example: '"She\'s burning the midnight oil for her exams."' },
    { enId: 'My bad', pt: 'orange-500', meaning: 'My mistake', example: '"Oops, I messed up."' },
    { enId: 'Lay someone off', pt: 'red-500', meaning: 'Terminate employment', example: '"The factory laid off 50 workers."' },
    { enId: 'Puppy love', pt: 'pink-500', meaning: 'Childlike affection', example: '"It was just puppy love."' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6 w-full max-w-6xl mx-auto">
      {items.map((item, i) => (
        <IdiomCard key={i} enId={item.enId} pt={item.pt} meaning={item.meaning} example={item.example} />
      ))}
    </div>
  );
}
