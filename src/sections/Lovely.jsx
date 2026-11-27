import { IdiomCard } from '../components/IdiomCard';

export function Lovely() {
  const items = [
    { enId: 'Give me some sugar', pt: 'rose-500', meaning: 'Ask for love/sweetness', example: '"Give me some sugar, honey."' },
    { enId: 'Piece of cake', pt: 'rose-500', meaning: 'Simple and easy work', example: '"The test was a piece of cake."' },
    { enId: 'Head over heels', pt: 'rose-500', meaning: 'In love', example: '"He is head over heels in love."' },
    { enId: 'Tie the knot', pt: 'rose-500', meaning: 'Marriage ceremony', example: '"They tied the knot last summer."' },
    { enId: 'Apple of my eye', pt: 'pink-500', meaning: 'Beloved person', example: '"My granddaughter is the apple of my eye."' },
    { enId: 'Better half', pt: 'pink-500', meaning: 'Partner', example: '"I\'m going out with my better half."' },
    { enId: 'Puppy love', pt: 'pink-500', meaning: 'Childlike affection', example: '"It was just puppy love."' },
    { enId: 'Match made in heaven', pt: 'rose-500', meaning: 'Foreign love', example: '"They are a match made in heaven."' },
    { enId: 'Absence makes the heart grow fonder', pt: 'indigo-500', meaning: 'Longing increases love', example: '"Absence makes the heart grow fonder."' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6 w-full max-w-6xl mx-auto">
      {items.map((item, i) => (
        <IdiomCard key={i} enId={item.enId} pt={item.pt} meaning={item.meaning} example={item.example} />
      ))}
    </div>
  );
}
