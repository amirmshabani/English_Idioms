// Idiom content, extracted from the original static pages so the React
// version shows exactly the same idioms, translations and examples.
// Each idiom now has an `examples` array (3 sentences) instead of one `example`.

export const categories = [
  {
    id: "daily-life",
    path: "/daily-life",
    title: "Daily Life",
    emoji: "🌤️",
    accent: "blue",
    description: "Common idioms for everyday conversations.",
    card: {
      border: "border-blue-400/25",
      badge: "bg-blue-500/15 text-blue-300 group-hover:bg-blue-500/25",
      title: "text-blue-300",
      hover: "hover:bg-blue-500/10",
      dot: "bg-blue-400",
    },
    items: [
      {
        en: "Break the ice",
        fa: "یخِ جمع را شکستن",
        meaning: "شروع مکالمه یا ایجاد آشنایی",
        examples: [
          "A joke can break the ice.",
          "He asked about her hobbies to break the ice.",
          "Games are a great way to break the ice at parties.",
        ],
      },
      {
        en: "Sleep on it",
        fa: "تا فردا درباره‌اش فکر کردن",
        meaning:
          "تصمیم را فوری نگرفتن و تا روز بعد صبر کردن تا با ذهن آرام‌تر تصمیم بگیری.",
        examples: [
          "Don't decide now. Sleep on it and tell me tomorrow.",
          "I need to sleep on it before I buy the car.",
          "She slept on it and changed her mind in the morning.",
        ],
      },
      {
        en: "Take turns",
        fa: "نوبتی انجام دادن کاری",
        meaning: "به‌نوبت کاری را انجام دادن",
        examples: [
          "Take it in turns to read the dialogue.",
          "Amir, you can't use the computer all the time; you'll have to take it in turns.",
          "My father and I took turns driving so that neither of us would tire out.",
        ],
      },
      {
        en: "Hit the sack",
        fa: "رفتن به تختخواب",
        meaning: "رفتن برای خوابیدن",
        examples: [
          "I'm tired. I'll hit the sack.",
          "It was midnight, so we hit the sack.",
          "He hit the sack right after dinner.",
        ],
      },
      {
        en: "Piece of cake",
        fa: "مثل آب خوردن",
        meaning: "کار بسیار ساده و راحت",
        examples: [
          "The test was a piece of cake.",
          "Cooking rice is a piece of cake.",
          "Don't worry, fixing this is a piece of cake.",
        ],
      },
      {
        en: "Under the weather",
        fa: "کمی ناخوش بودن",
        meaning: "احساس کمی بیماری",
        examples: [
          "I'm feeling under the weather today.",
          "She stayed home because she was under the weather.",
          "He looks a bit under the weather.",
        ],
      },
      {
        en: "Call it a day",
        fa: "کار امروز را تمام کردن",
        meaning: "توقف کار برای امروز",
        examples: [
          "Let's call it a day.",
          "We've worked for ten hours, so let's call it a day.",
          "The painters called it a day at five.",
        ],
      },
      {
        en: "Once in a blue moon",
        fa: "هر چند وقت یک‌بار",
        meaning: "بسیار نایاب و کم‌تکرار",
        examples: [
          "We eat fast food once in a blue moon.",
          "He visits us once in a blue moon.",
          "It snows here once in a blue moon.",
        ],
      },
      {
        en: "Burn the midnight oil",
        fa: "تا دیروقت کار کردن",
        meaning: "تا دیر شب بیدار کار کردن",
        examples: [
          "She's burning the midnight oil for her exams.",
          "I had to burn the midnight oil to finish the project.",
          "Students often burn the midnight oil before finals.",
        ],
      },
      {
        en: "Cost an arm and a leg",
        fa: "قیمتِ بسیار گران",
        meaning: "بسیار گران بودن",
        examples: [
          "That car costs an arm and a leg.",
          "Dental work here costs an arm and a leg.",
          "Their wedding cost an arm and a leg.",
        ],
      },
      {
        en: "Hit the books",
        fa: "کتاب خواندن",
        meaning: "جدی مشغول درس خواندن و مطالعه کردن",
        examples: [
          "I need to hit the books before the exam.",
          "She's hitting the books at the library all afternoon.",
          "Hit the books and put your phone away.",
        ],
      },
      {
        en: "Call it a night",
        fa: "پایان دادن به شب",
        meaning: "پایان دادن به شب و رفتن به خانه",
        examples: [
          "It's getting late, so let's call it a night.",
          "We worked on the project for hours — time to call it a night.",
          "She called it a night after finishing her book.",
        ],
      },
      {
        en: "Keep up with the Joneses",
        fa: "تلاش برای رسیدن به سطح دیگران",
        meaning: "مقایسه کردن خود با دیگران از نظر موفقیت و دارایی",
        examples: [
          "We don't need to keep up with the Joneses.",
          "He bought a bigger house just to keep up with the Joneses.",
          "Trying to keep up with the Joneses can be very expensive.",
        ],
      },
      {
        en: "Bite the bullet",
        fa: "تحمل کردن شرایط سخت",
        meaning: "انجام کاری دشوار با وجود ناراحتی",
        examples: [
          "I'll bite the bullet and fix the car myself.",
          "She bit the bullet and finally went to the dentist.",
          "We had to bite the bullet and announce the delay.",
        ],
      },
      {
        en: "Get cold feet",
        fa: "دلشورزه شدن",
        meaning: "منصرف شدن از کاری درست پیش از انجام دادنش",
        examples: [
          "I got cold feet and didn't go to the interview.",
          "She was going to buy the house but got cold feet.",
          "He got cold feet when the exam date arrived.",
        ],
      },
      {
        en: "Out of the blue",
        fa: "ناگهانی و غیرمنتظره",
        meaning: "به‌طور ناگهانی و بدون هشدار",
        examples: [
          "Her call came completely out of the blue.",
          "The invitation arrived out of the blue.",
          "He offered to help us out of the blue.",
        ],
      },
      {
        en: "Let the cat out of the bag",
        fa: "لو دادن راز",
        meaning: "افشا کردن اطلاعاتی که باید پنهان بماند",
        examples: [
          "Don't let the cat out of the bag about the surprise.",
          "He let the cat out of the bag during lunch.",
          "Try not to let the cat out of the bag before Friday.",
        ],
      },
      {
        en: "Get something off the ground",
        fa: "راه‌اندازی کردن یک کار",
        meaning: "شروع کردن و عملیاتی کردن یک پروژه",
        examples: [
          "Let's get the fundraiser off the ground.",
          "It took two months to get the website off the ground.",
          "We need to get the new product off the ground by spring.",
        ],
      },
      {
        en: "Cut corners",
        fa: "دور زدن قوانین برای سرعت",
        meaning: "کوتاه آمدن از روش درست برای صرفه‌جویی در زمان یا هزینه",
        examples: [
          "Don't cut corners on safety.",
          "The builder cut corners to finish the job faster.",
          "We can't cut corners if we want a quality result.",
        ],
      },
      {
        en: "Kick the bucket",
        fa: "مردن",
        meaning: "درگذشتن، به‌صورت محاوره‌ای و غیررسمی",
        examples: [
          "The old radio finally kicked the bucket.",
          "His grandfather kicked the bucket last winter.",
          "Our old car finally kicked the bucket on the highway.",
        ],
      },
      {
        en: "Miss the boat",
        fa: "از دست دادن فرصت",
        meaning: "فرصت را از دست دادن",
        examples: [
          "Hurry up, or we'll miss the boat.",
          "He missed the boat on that investment.",
          "If you don't apply now, you'll miss the boat.",
        ],
      },
      {
        en: "Take it easy",
        fa: "آرام گرفتن",
        meaning: "آرام بودن و شتاب نکردن",
        examples: [
          "Take it easy, there's still plenty of time.",
          "Take it easy on yourself after such a long day.",
          "We're just relaxing on the balcony — take it easy.",
        ],
      },
      {
        en: "Get the hang of something",
        fa: "یاد گرفتن کاری",
        meaning: "فهمیدن روش انجام یک کار پس از کمی تمرین",
        examples: [
          "It took me a week to get the hang of riding a bike.",
          "You'll get the hang of it after a few tries.",
          "She got the hang of the new software quickly.",
        ],
      },
      {
        en: "Clean up",
        fa: "مرتب کردن",
        meaning: "مرتب و تمیز کردن جایی",
        examples: [
          "Let's clean up the kitchen before dinner.",
          "Please clean up your mess.",
          "We cleaned up the garden all afternoon.",
        ],
      },
      {
        en: "Turn down",
        fa: "رد کردن",
        meaning: "نپذیرفتن یک پیشنهاد یا درخواست",
        examples: [
          "She turned down the invitation politely.",
          "He turned down the job offer for a better one.",
          "They turned down our request.",
        ],
      },
      {
        en: "Look forward to",
        fa: "مشتاقانه منتظر بودن",
        meaning: "با اشتیاق منتظر چیزی در آینده بودن",
        examples: [
          "I look forward to hearing from you.",
          "We're looking forward to the summer holiday.",
          "She looks forward to meeting your family.",
        ],
      },
      {
        en: "Make up one's mind",
        fa: "تصمیم گرفتن",
        meaning: "تصمیم نهایی گرفتن",
        examples: [
          "I can't make up my mind about the color.",
          "He finally made up his mind and bought the blue car.",
          "Make up your mind before the shop closes.",
        ],
      },
      {
        en: "Run errands",
        fa: "انجام کارهای کوچک بیرون از خانه",
        meaning: "انجام کارهای کوتاه و روزمره بیرون از خانه",
        examples: [
          "I need to run a few errands this afternoon.",
          "She's out running errands.",
          "Can you run a couple of errands for me?",
        ],
      },
      {
        en: "In the nick of time",
        fa: "درست در آخرین لحظه",
        meaning: "دقیقاً در آخرین لحظه ممکن",
        examples: [
          "The doctor arrived in the nick of time.",
          "We finished the report in the nick of time.",
          "She caught the bus in the nick of time.",
        ],
      },
    ],
  },
  {
    id: "business",
    path: "/business",
    title: "Business",
    emoji: "💼",
    accent: "amber",
    description: "Idioms used at work, in meetings, emails and the office.",
    card: {
      border: "border-amber-400/25",
      badge: "bg-amber-500/15 text-amber-300 group-hover:bg-amber-500/25",
      title: "text-amber-300",
      hover: "hover:bg-amber-500/10",
      dot: "bg-amber-400",
    },
    items: [
      {
        en: "Corner the market",
        fa: "تسلط بر بازار",
        meaning: "کنترل بیشترِ یک بخش از بازار",
        examples: [
          "They cornered the market in organic coffee.",
          "The company cornered the market on cheap smartphones.",
          "No one has cornered the market on AI tools yet.",
        ],
      },
      {
        en: "Cutting-edge",
        fa: "پیشرو / جدیدترین",
        meaning: "بسیار مدرن و پیشرفته",
        examples: [
          "This phone has a cutting-edge camera.",
          "The lab uses cutting-edge technology.",
          "She works for a cutting-edge design studio.",
        ],
      },
      {
        en: "Think outside the box",
        fa: "فکر کردن خارج از چارچوب",
        meaning: "فکر خلاق و غیرمعمول",
        examples: [
          "We must think outside the box to grow.",
          "Our competitors are strong, so we need to think outside the box.",
          "She always thinks outside the box when solving problems.",
        ],
      },
      {
        en: "Back to the drawing board",
        fa: "بازگشت به نقطه شروع",
        meaning: "شروع مجدد پس از شکست یک طرح",
        examples: [
          "The plan failed — back to the drawing board.",
          "The client rejected the design, so it’s back to the drawing board.",
          "Our first prototype broke; back to the drawing board.",
        ],
      },
      {
        en: "Learn the ropes",
        fa: "یادگیری اصول کار",
        meaning: "آموختن مبانی یک شغل جدید",
        examples: [
          "Give her two weeks to learn the ropes.",
          "It took him a month to learn the ropes.",
          "A mentor will help new staff learn the ropes.",
        ],
      },
      {
        en: "By the book",
        fa: "طبق قوانین",
        meaning: "پیروی دقیق از قوانین و مقررات",
        examples: [
          "Our accountant does everything by the book.",
          "The manager insists on doing things by the book.",
          "The police officer handled the case by the book.",
        ],
      },
      {
        en: "Ballpark figure",
        fa: "تخمین تقریبی",
        meaning: "تخمین تقریبی از هزینه یا زمان",
        examples: [
          "Can you give me a ballpark figure?",
          "My ballpark figure is around $5,000.",
          "I don't have exact numbers, just a ballpark figure.",
        ],
      },
      {
        en: "Lay someone off",
        fa: "کسی را تعدیل کردن",
        meaning: "پایان همکاری به دلیل کاهش نیاز به کار",
        examples: [
          "The factory laid off 50 workers.",
          "They had to lay off staff because of losses.",
          "He was laid off last spring.",
        ],
      },
      {
        en: "Get down to business",
        fa: "شروع کردن به کار جدی",
        meaning: "دست کم کردن از حرف و شروع کردن به کار اصلی",
        examples: [
          "Let's get down to business.",
          "We have a lot of work, so let's get down to business.",
          "After the introductions they got down to business.",
        ],
      },
      {
        en: "Keep something under wraps",
        fa: "پنهان نگه داشتن",
        meaning: "پنهان کردن اطلاعات تا زمان مناسب",
        examples: [
          "Keep the merger under wraps until Friday.",
          "He kept the news under wraps all week.",
          "The whole plan was kept under wraps until the launch.",
        ],
      },
      {
        en: "Get the ball rolling",
        fa: "به راه انداختن کار",
        meaning: "شروع کردن یک فرایند یا فعالیت",
        examples: [
          "Let's get the ball rolling on this project.",
          "A short meeting got the ball rolling.",
          "We need someone to get the ball rolling.",
        ],
      },
      {
        en: "On the same page",
        fa: "هماهنگ و هم‌فکر",
        meaning: "داشتن درک و برداشت یکسان از یک موضوع",
        examples: [
          "Let's make sure we're on the same page.",
          "Are we on the same page about the deadline?",
          "The meeting put everyone on the same page.",
        ],
      },
      {
        en: "Think big",
        fa: "بزرگ فکر کردن",
        meaning: "داشتن نگاه بلندمدت و بزرگ",
        examples: [
          "If you want to lead the industry, think big.",
          "The founders thought big from day one.",
          "We need to think big, not settle for a small project.",
        ],
      },
      {
        en: "A long shot",
        fa: "احتمال کم",
        meaning: "کاری که شانس موفقیت کمی دارد",
        examples: [
          "Getting the contract was a long shot.",
          "It's a long shot, but we applied anyway.",
          "Don't count on it — it's a long shot.",
        ],
      },
      {
        en: "Up in the air",
        fa: "نامشخص و هنوز قطعی‌نشده",
        meaning: "در وضعیت نامعین و در حال بررسی",
        examples: [
          "The launch date is still up in the air.",
          "Our plans are up in the air until the budget is approved.",
          "Nothing is decided yet; everything is up in the air.",
        ],
      },
      {
        en: "Call it quits",
        fa: "دست کشیدن از کار",
        meaning: "متوقف کردن یک تلاش یا فعالیت",
        examples: [
          "After three failed attempts, we called it quits.",
          "He called it quits and went home.",
          "They called it quits before the deadline.",
        ],
      },
      {
        en: "Take the plunge",
        fa: "ریسک کردن و اقدام قاطع",
        meaning: "اقدام شجاعانه با ریسک بالا",
        examples: [
          "She took the plunge and started her own company.",
          "They finally took the plunge and bought a house.",
          "Taking the plunge is scary, but it's worth it.",
        ],
      },
      {
        en: "Go the extra mile",
        fa: "بیش از حد انتظار تلاش کردن",
        meaning: "بیشتر از حد لازم کوشیدن",
        examples: [
          "She always goes the extra mile for her clients.",
          "Going the extra mile got him a promotion.",
          "We went the extra mile to finish on time.",
        ],
      },
      {
        en: "Cut the staff",
        fa: "کاهش نیروی انسانی",
        meaning: "کم کردن تعداد کارکنان",
        examples: [
          "The company cut the staff in March.",
          "They cut the staff when sales dropped.",
          "Cutting the staff was the last option for them.",
        ],
      },
      {
        en: "In the pipeline",
        fa: "در دست بررسی یا در راه",
        meaning: "در حال آماده‌سازی یا در انتظار اجرا",
        examples: [
          "We have three new products in the pipeline.",
          "A big project is in the pipeline for next quarter.",
          "Two new hires are in the pipeline.",
        ],
      },
      {
        en: "Wear many hats",
        fa: "انجام چند نقش مختلف",
        meaning: "بر عهده گرفتن چند مسئولیت به‌طور همزمان",
        examples: [
          "In a small startup you wear many hats.",
          "She wears many hats as office manager.",
          "Our team wears many hats during the busy season.",
        ],
      },
      {
        en: "Run a tight ship",
        fa: "اداره دقیق و منظم",
        meaning: "اداره یک کسب‌وکار با نظم و کنترل زیاد",
        examples: [
          "She runs a tight ship.",
          "Our manager runs a tight ship and misses nothing.",
          "Running a tight ship kept the project on schedule.",
        ],
      },
      {
        en: "Jump the gun",
        fa: "زودهنگام اقدام کردن",
        meaning: "اقدام کردن پیش از زمان مناسب یا بدون اجازه",
        examples: [
          "Don't jump the gun and announce it early.",
          "He jumped the gun and started without approval.",
          "The company jumped the gun on the launch.",
        ],
      },
      {
        en: "Talk the talk",
        fa: "صحبت کردن به سبک حرفه‌ای",
        meaning: "حرف زدن مثل یک متخصص در آن حوزه",
        examples: [
          "He can talk the talk, but can he do it?",
          "Interns must learn to talk the talk.",
          "She talks the talk when it comes to finance.",
        ],
      },
      {
        en: "Weather the storm",
        fa: "دوام آوردن در روزهای سخت",
        meaning: "از مشکلات و بحران‌ها جان سالم به در بردن",
        examples: [
          "Small shops struggled to weather the storm.",
          "The team weathered the storm and delivered on time.",
          "His business weathered the storm of rising costs.",
        ],
      },
      {
        en: "Beat the competition",
        fa: "شکست دادن رقبا",
        meaning: "بهتر بودن از رقبا و جذب مشتری بیشتر",
        examples: [
          "Low prices help us beat the competition.",
          "Their quality service beats the competition.",
          "We need real quality to beat the competition.",
        ],
      },
      {
        en: "Pull your weight",
        fa: "به‌درستی انجام دادن سهم خود",
        meaning: "کار کردن به‌اندازه‌ای که بر عهده سپرده شده",
        examples: [
          "Everyone must pull their weight.",
          "If you don't pull your weight, we'll have a talk.",
          "The team pulled its weight and hit the target.",
        ],
      },
    ],
  },
  {
    id: "lovely",
    path: "/lovely",
    title: "Lovely",
    emoji: "❤️",
    accent: "rose",
    description: "Idioms about love, friendship and relationships.",
    card: {
      border: "border-rose-400/25",
      badge: "bg-rose-500/15 text-rose-300 group-hover:bg-rose-500/25",
      title: "text-rose-300",
      hover: "hover:bg-rose-500/10",
      dot: "bg-rose-400",
    },
    items: [
      {
        en: "Give me some sugar",
        fa: "به من یک بوسه بده",
        meaning: "درخواست بوسه از کسی عزیز",
        examples: [
          "Give me some sugar, honey.",
          "Come here and give me some sugar!",
          "Before you leave, give me some sugar.",
        ],
      },
      {
        en: "Head over heels",
        fa: "یک‌دنده عاشق شدن",
        meaning: "عشق عمیق و کامل نسبت به کسی",
        examples: [
          "He is head over heels in love.",
          "She fell head over heels for him.",
          "They are head over heels for each other.",
        ],
      },
      {
        en: "Break down",
        fa: "زدن زیر گریه",
        meaning: "از شدت ناراحتی ناگهان شروع به گریه کردن",
        examples: [
          "She sat in the car and broke down in tears.",
          "He broke down for no reason.",
          "While watching the movie, she broke down.",
        ],
      },
      {
        en: "Tie the knot",
        fa: "ازدواج کردن",
        meaning: "ازدواج کردن",
        examples: [
          "They tied the knot last summer.",
          "My brother is tying the knot next month.",
          "After five years together, they decided to tie the knot.",
        ],
      },
      {
        en: "Apple of my eye",
        fa: "نور چشم من",
        meaning: "کسی بسیار عزیز",
        examples: [
          "My granddaughter is the apple of my eye.",
          "Her youngest son is the apple of her eye.",
          "You are the apple of my eye.",
        ],
      },
      {
        en: "Better half",
        fa: "نیمه بهتر",
        meaning: "همسر یا شریک زندگی",
        examples: [
          "I'm going out with my better half.",
          "Let me ask my better half first.",
          "He introduced me to his better half.",
        ],
      },
      {
        en: "Puppy love",
        fa: "عشق نوجوانانه",
        meaning: "عشق زودگذر نوجوانان",
        examples: [
          "It was just puppy love.",
          "They were in puppy love at fifteen.",
          "Their puppy love ended after one summer.",
        ],
      },
      {
        en: "A match made in heaven",
        fa: "زوج آسمانی",
        meaning: "جفت کامل و سازگار",
        examples: [
          "They are a match made in heaven.",
          "Pizza and cola are a match made in heaven.",
          "Everyone says Sara and Ali are a match made in heaven.",
        ],
      },
      {
        en: "Absence makes the heart grow fonder",
        fa: "دوری باعث عشق بیشتر می‌شود",
        meaning: "جدایی عشق را بیشتر می‌کند",
        examples: [
          "Absence makes the heart grow fonder.",
          "He's away for work, but absence makes the heart grow fonder.",
          "After a month apart, they proved that absence makes the heart grow fonder.",
        ],
      },
      {
        en: "Love at first sight",
        fa: "عشق در نگاه اول",
        meaning: "عشق و کشش فوری در اولین برخورد",
        examples: [
          "It was love at first sight.",
          "She always believed in love at first sight.",
          "Their love at first sight turned into a lasting relationship.",
        ],
      },
      {
        en: "Sweep someone off their feet",
        fa: "عاشق کردن کسی",
        meaning: "چنان تحت تأثیر قرار دادن که عاشق شود",
        examples: [
          "He swept her off his feet on their first date.",
          "Her kindness swept him off his feet.",
          "They were both swept off their feet by the trip.",
        ],
      },
      {
        en: "Wear your heart on your sleeve",
        fa: "احساسات خود را علنی نشان دادن",
        meaning: "آشکار بودن احساسات و هیجان‌ها",
        examples: [
          "Don't wear your heart on your sleeve with strangers.",
          "She wears her heart on her sleeve and never hides her feelings.",
          "He wore his heart on his sleeve and started crying in the meeting.",
        ],
      },
      {
        en: "Walk on air",
        fa: "سرشار از خوشحالی بودن",
        meaning: "احساس شادی و سرمستی زیاد",
        examples: [
          "She was walking on air after the promotion.",
          "They walked on air all week after the good news.",
          "He walks on air whenever she is around.",
        ],
      },
      {
        en: "Butterflies in your stomach",
        fa: "حس پروانه در شکم",
        meaning: "احساس هیجان و اضطراب شیرین پیش از رویدادی مهم",
        examples: [
          "I had butterflies in my stomach before the interview.",
          "She felt butterflies in her stomach on her wedding day.",
          "He gets butterflies in his stomach before every performance.",
        ],
      },
      {
        en: "A blessing in disguise",
        fa: "موهبتی در پوشش بدبختی",
        meaning: "چیزی که در ابتدا بد به نظر می‌رسد اما در واقع سودمند است",
        examples: [
          "Losing that job turned out to be a blessing in disguise.",
          "The rain was a blessing in disguise for the crops.",
          "Sometimes a rejection is a blessing in disguise.",
        ],
      },
      {
        en: "Blow someone away",
        fa: "شگفت‌زده کردن کسی",
        meaning: "ایجاد تعجب و تحسین زیاد",
        examples: [
          "Her performance blew everyone away.",
          "The food at the wedding blew all the guests away.",
          "His closing speech blew the investors away.",
        ],
      },
      {
        en: "Pull someone's leg",
        fa: "شوخی کردن با کسی",
        meaning: "مسخره کردن یا شوخی دوستانه با کسی",
        examples: [
          "Stop pulling my leg, I'm serious.",
          "They pull each other's legs all the time.",
          "He was only pulling her leg about the new haircut.",
        ],
      },
      {
        en: "The spitting image of",
        fa: "دقیقاً شبیه کسی",
        meaning: "کاملاً شبیه بودن به فردی دیگر",
        examples: [
          "He is the spitting image of his father.",
          "She looks like the spitting image of her aunt.",
          "The baby is the spitting image of his big brother.",
        ],
      },
      {
        en: "Live happily ever after",
        fa: "به خوشی زندگی کردن تا ابد",
        meaning: "پایان خوش یک داستان عاشقانه",
        examples: [
          "And they lived happily ever after.",
          "The couple lived happily ever after in a small village.",
          "Every good love story ends with living happily ever after.",
        ],
      },
      {
        en: "Have a heart of gold",
        fa: "دلی از طلا",
        meaning: "بسیار مهربان و سخاوتمند بودن",
        examples: [
          "She has a heart of gold.",
          "Our neighbour has a heart of gold and helps everyone.",
          "He showed a heart of gold when she lost her job.",
        ],
      },
      {
        en: "Follow your heart",
        fa: "راه دل را پیروی کردن",
        meaning: "انتخاب کردن بر اساس احساس و وجدان",
        examples: [
          "Follow your heart and take the job.",
          "She followed her heart and moved abroad.",
          "When in doubt, follow your heart.",
        ],
      },
      {
        en: "Be a shoulder to cry on",
        fa: "تکیه‌گاه کسی بودن",
        meaning: "همراهی و دلگرمی دادن به کسی در ناراحتی",
        examples: [
          "Call me if you need someone to be a shoulder to cry on.",
          "He was a shoulder to cry on after her divorce.",
          "Friends are the best shoulder to cry on.",
        ],
      },
      {
        en: "Send someone flowers",
        fa: "گل فرستادن",
        meaning: "فرستادن گل به‌عنوان نشانه محبت",
        examples: [
          "He sent her flowers on her birthday.",
          "She sent flowers to her best friend.",
          "Sending someone flowers always brightens their day.",
        ],
      },
      {
        en: "Love to death",
        fa: "خیلی زیاد و از ته دل",
        meaning: "علاقه‌ای بسیار شدید",
        examples: [
          "I love this song to death.",
          "She loves her kids to death.",
          "He loves Italian food to death.",
        ],
      },
      {
        en: "Marry for love",
        fa: "از روی عشق ازدواج کردن",
        meaning: "ازدواج بر پایه عشق، نه مصلحت",
        examples: [
          "They chose to marry for love.",
          "She wanted to marry for love, not money.",
          "Marrying for love takes real courage.",
        ],
      },
      {
        en: "Make someone's heart melt",
        fa: "دل کسی را آب کردن",
        meaning: "ایجاد حس مهربانی و تأثر در دل کسی",
        examples: [
          "That song made my heart melt.",
          "His apology melted her heart.",
          "The puppy made her heart melt.",
        ],
      },
      {
        en: "Take a fancy to someone",
        fa: "به کسی علاقه‌مند شدن",
        meaning: "جذب شدن و علاقه پیدا کردن به کسی",
        examples: [
          "She took a fancy to him right away.",
          "The kids took a fancy to their new teacher.",
          "He took a fancy to her cooking and stayed for dinner.",
        ],
      },
      {
        en: "Chase the dream",
        fa: "دنبال کردن رویا",
        meaning: "تلاش برای رسیدن به آرزوی دلخواه",
        examples: [
          "Don't stop chasing the dream.",
          "They moved abroad to chase the dream.",
          "He left his job to chase the dream of running his own company.",
        ],
      },
    ],
  },
  {
    id: "travel",
    path: "/travel",
    title: "Travel",
    emoji: "✈️",
    accent: "lime",
    description: "Idioms for trips, vacations and getting around.",
    card: {
      border: "border-lime-400/25",
      badge: "bg-lime-500/15 text-lime-300 group-hover:bg-lime-500/25",
      title: "text-lime-300",
      hover: "hover:bg-lime-500/10",
      dot: "bg-lime-400",
    },
    items: [
      {
        en: "Hit the road",
        fa: "راه افتادن",
        meaning: "شروع سفر یا حرکت از محل",
        examples: [
          "We hit the road at 6 a.m.",
          "It's late, so let's hit the road.",
          "They hit the road right after breakfast.",
        ],
      },
      {
        en: "Catch the red-eye",
        fa: "پرواز دیروقت شب",
        meaning: "پروازی که در شب انجام می‌شود",
        examples: [
          "I caught the red-eye to London.",
          "She always catches the red-eye to save money.",
          "We'll catch the red-eye and arrive in the morning.",
        ],
      },
      {
        en: "Off the beaten path",
        fa: "خارج از مسیر معمول",
        meaning: "مکانی دورافتاده و کم‌شناخته",
        examples: [
          "We like to travel off the beaten path.",
          "This village is off the beaten path.",
          "I prefer hotels off the beaten path.",
        ],
      },
      {
        en: "Travel light",
        fa: "با بار سبک سفر کردن",
        meaning: "با وسایل کم سفر کردن",
        examples: [
          "For camping, travel light.",
          "I always travel light with just a backpack.",
          "You should travel light on short trips.",
        ],
      },
      {
        en: "Live out of a suitcase",
        fa: "زندگی با چمدان",
        meaning: "سفر مداوم بدون اقامت در خانه",
        examples: [
          "Sales reps live out of a suitcase.",
          "During the tour, the band lived out of a suitcase.",
          "I'm tired of living out of a suitcase.",
        ],
      },
      {
        en: "Hit a snag",
        fa: "به مشکل خوردن",
        meaning: "مواجهه با مشکل غیرمنتظره",
        examples: [
          "We hit a snag at the border.",
          "Our flight hit a snag and was delayed.",
          "We hit a snag when the car broke down.",
        ],
      },
      {
        en: "Call shotgun",
        fa: "صندلی جلو را برداشتن",
        meaning: "ادعای صندلی کنار راننده",
        examples: [
          "I call shotgun!",
          "Quick, call shotgun before your brother does.",
          "She called shotgun and jumped in the car.",
        ],
      },
      {
        en: "Get away from it all",
        fa: "از روزمرگی فاصله گرفتن",
        meaning: "فرار از شلوغی و روتین روزمره",
        examples: [
          "We need to get away from it all.",
          "A cabin in the mountains is perfect to get away from it all.",
          "He went to an island to get away from it all.",
        ],
      },
      {
        en: "Take off",
        fa: "بلند شدن (هواپیما)",
        meaning: "جدا شدن هواپیما از زمین و حرکت به سمت مقصد",
        examples: [
          "The plane took off on time.",
          "We took off just before the storm arrived.",
          "The flight took off with a two-hour delay.",
        ],
      },
      {
        en: "Land",
        fa: "فرود آمدن",
        meaning: "نشستن هواپیما در مقصد",
        examples: [
          "We landed safely in Tehran.",
          "The plane landed ten minutes early.",
          "They landed at the airport after midnight.",
        ],
      },
      {
        en: "Pack your bags",
        fa: "چمدان بستن",
        meaning: "آماده شدن برای سفر",
        examples: [
          "Pack your bags, we're leaving tomorrow.",
          "We packed our bags the night before the flight.",
          "Time to pack your bags and hit the road.",
        ],
      },
      {
        en: "Jet lag",
        fa: "خستگی و کلافگی سفر",
        meaning: "اختلال در خواب و بدن پس از پرواز طولانی",
        examples: [
          "I'm still fighting jet lag.",
          "Jet lag hit me hard after the flight to Canada.",
          "A good night's sleep usually cures jet lag.",
        ],
      },
      {
        en: "Get around",
        fa: "جابه‌جا شدن در شهر",
        meaning: "حرکت کردن از یک نقطه به نقطه دیگر با وسیله نقلیه",
        examples: [
          "It's easy to get around here by metro.",
          "How did you get around the city without a car?",
          "We got around mostly on foot.",
        ],
      },
      {
        en: "Lose your way",
        fa: "گم شدن در راه",
        meaning: "ناآگاهانه از مسیر اصلی خارج شدن و گم شدن",
        examples: [
          "We lost our way in the old city.",
          "Don't lose your way in the mountains.",
          "She lost her way looking for the hotel.",
        ],
      },
      {
        en: "Check in",
        fa: "ثبت ورود و پذیرش",
        meaning: "ثبت ورود در هتل یا هنگام سوار شدن به پرواز",
        examples: [
          "We checked in at the hotel at two.",
          "Passengers can check in from ten in the morning.",
          "We checked in and went straight to our room.",
        ],
      },
      {
        en: "Off the map",
        fa: "دور از نقشه",
        meaning: "در جایی دورافتاده و بی‌نشان",
        examples: [
          "The beach is off the map, past the last village.",
          "We stayed in a village that's off the map.",
          "His favourite hideaway is truly off the map.",
        ],
      },
      {
        en: "Off the grid",
        fa: "بی‌خبر از همه جا",
        meaning: "دور از زندگی شهری و ارتباط با دنیا",
        examples: [
          "They live off the grid in a forest cabin.",
          "We went off the grid for a week.",
          "The resort is completely off the grid.",
        ],
      },
      {
        en: "Make a stopover",
        fa: "توقف در میانه راه",
        meaning: "توقف کوتاه در مسیر سفر",
        examples: [
          "We made a stopover in Istanbul.",
          "The flight includes a stopover in Doha.",
          "Let's make a stopover in Paris for a day.",
        ],
      },
      {
        en: "Travel in style",
        fa: "با کلاس و تجمل سفر کردن",
        meaning: "سفر کردن با تجمل و امکانات خوب",
        examples: [
          "He likes to travel in style.",
          "They travelled in style on the luxury train.",
          "You can travel in style without spending a fortune.",
        ],
      },
      {
        en: "Sightsee",
        fa: "گردش در مکان‌های دیدنی",
        meaning: "گشت‌وگذار برای دیدن جاهای گردشگری",
        examples: [
          "We sightsee all day and rest in the evening.",
          "There is so much to sightsee in Rome.",
          "They spent the morning sightseeing in the old town.",
        ],
      },
      {
        en: "Road trip",
        fa: "سفر جاده‌ای",
        meaning: "سفر با ماشین در جاده",
        examples: [
          "We took a road trip across the country.",
          "A road trip is the best way to see the coast.",
          "Her road trip across Europe lasted three months.",
        ],
      },
      {
        en: "Off-season",
        fa: "خارج از فصل اوج",
        meaning: "در زمانی خارج از فصل شلوغ گردشگری",
        examples: [
          "We travel off-season to save money.",
          "Off-season, the island is quiet and cheap.",
          "Hotels are much cheaper in the off-season.",
        ],
      },
      {
        en: "Travel the world",
        fa: "سفر در سراسر جهان",
        meaning: "گشت‌وگذار در نقاط مختلف دنیا",
        examples: [
          "He dreams of traveling the world.",
          "They have traveled the world together for ten years.",
          "Traveling the world changes how you see things.",
        ],
      },
      {
        en: "Land on your feet",
        fa: "به‌خوبی از پس مشکل برآمدن",
        meaning: "خوشبختانه و بدون آسیب از یک وضعیت سخت عبور کردن",
        examples: [
          "She landed on her feet after the interview.",
          "The company landed on its feet despite the crisis.",
          "He landed on his feet with a job at another company.",
        ],
      },
      {
        en: "Scenic route",
        fa: "مسیر چشم‌نواز",
        meaning: "راهی زیبا و دیدنی برای سفر",
        examples: [
          "We took the scenic route along the coast.",
          "The scenic route adds an hour to the trip.",
          "Choose the scenic route if you have time.",
        ],
      },
      {
        en: "Travel bug",
        fa: "هوس و اشتیاق سفر",
        meaning: "میل شدید به سفر کردن",
        examples: [
          "He has a serious travel bug.",
          "The travel bug hit her as soon as she landed.",
          "Her travel bug never really goes away.",
        ],
      },
      {
        en: "Home away from home",
        fa: "خانه‌ای دور از خانه",
        meaning: "جایی که در سفر حس خانه کردن دارد",
        examples: [
          "This little café is my home away from home.",
          "The guesthouse felt like a home away from home.",
          "We found a home away from home in that small town.",
        ],
      },
    ],
  },
  {
    id: "phrasal-verbs",
    path: "/phrasal-verbs",
    title: "Phrasal Verbs",
    heading: "🔗 Phrasal Verbs",
    emoji: "🔗",
    accent: "indigo",
    description:
      "Essential phrasal verbs for daily conversations, work and travel.",
    card: {
      border: "border-indigo-400/25",
      badge: "bg-indigo-500/15 text-indigo-300 group-hover:bg-indigo-500/25",
      title: "text-indigo-300",
      hover: "hover:bg-indigo-500/10",
      dot: "bg-indigo-400",
    },
    items: [
      {
        en: "Give up",
        fa: "تسلیم شدن / رها کردن",
        meaning: "دست کشیدن از کاری یا رها کردن یک تلاش",
        examples: [
          "Don't give up when the task gets hard.",
          "He gave up smoking last year.",
          "They gave up the idea after seeing the results.",
        ],
      },
      {
        en: "Look after",
        fa: "مراقبت کردن از",
        meaning: "نگهداری و رسیدگی کردن به کسی یا چیزی",
        examples: [
          "I look after my little brother on Fridays.",
          "She's looking after the plants while we're away.",
          "Who looks after the shop when you're on holiday?",
        ],
      },
      {
        en: "Put off",
        fa: "به تعویق انداختن",
        meaning: "عقب انداختن کاری برای انجام دادن در بعد",
        examples: [
          "Don't put off your homework until the last night.",
          "We put off the meeting until next week.",
          "He keeps putting off paying his rent.",
        ],
      },
      {
        en: "Find out",
        fa: "فهمیدن / کشف کردن",
        meaning: "به حقیقت یا پاسخ چیزی پی بردن",
        examples: [
          "Let's find out what time the train leaves.",
          "She found out about the news at work.",
          "We need to find out why the app keeps crashing.",
        ],
      },
      {
        en: "Turn on",
        fa: "روشن کردن",
        meaning: "فعال کردن دستگاه، نور یا سیستم",
        examples: [
          "Turn on the light, I can't see anything.",
          "She turned on the TV while she cooked.",
          "Turn on your microphone when you're ready to talk.",
        ],
      },
      {
        en: "Turn off",
        fa: "خاموش کردن",
        meaning: "غیرفعال کردن دستگاه یا قطع کردن برق",
        examples: [
          "Please turn off the tap while you brush your teeth.",
          "Turn off your notifications before the exam.",
          "He turned off the engine and stepped out.",
        ],
      },
      {
        en: "Pick up",
        fa: "برداشتن / جمع کردن",
        meaning: "برداشتن چیزی از جایی، یا سوار شدن برای سفر",
        examples: [
          "Can you pick up a bag of bread on your way home?",
          "She picked up the phone in the middle of a sentence.",
          "We picked up a taxi outside the station.",
        ],
      },
      {
        en: "Break down",
        fa: "خراب شدن",
        meaning: "از کار افتادن یا متوقف شدن ناگهانی یک وسیله یا فرایند",
        examples: [
          "Our car broke down on the highway.",
          "The website broke down during the sale.",
          "If the heating breaks down, call the landlord.",
        ],
      },
      {
        en: "Run out of",
        fa: "تهی شدن از",
        meaning: "تمام شدن ذخیره، وقت یا مقدار مورد نیاز",
        examples: [
          "We've run out of milk — I'll buy some later.",
          "She ran out of time before finishing the test.",
          "We're running out of patience with this delay.",
        ],
      },
      {
        en: "Show up",
        fa: "ظاهر شدن / حاضر شدن",
        meaning: "آمدن و حاضر شدن در جایی یا نزد کسی",
        examples: [
          "He showed up an hour late with no excuse.",
          "Come to my office tomorrow and we'll sort it out.",
          "The package finally showed up this morning.",
        ],
      },
      {
        en: "Work out",
        fa: "حل شدن / ورزش کردن",
        meaning: "درست کار کردن یک چیز، یا ورزش کردن در باشگاه",
        examples: [
          "Everything worked out in the end.",
          "The plan didn't work out, so we changed it.",
          "I work out three times a week.",
        ],
      },
      {
        en: "Figure out",
        fa: "درک کردن",
        meaning: "فهمیدن چیزی پس از فکر کردن و بررسی کردن",
        examples: [
          "I can't figure out how this program works.",
          "We finally figured out what had gone wrong.",
          "Let's figure out the budget before we start.",
        ],
      },
      {
        en: "Look for",
        fa: "دنبال گشتن",
        meaning: "جست‌وجو کردن برای پیدا کردن کسی یا چیزی",
        examples: [
          "I'm looking for my keys everywhere.",
          "She's looking for a job in the marketing field.",
          "They've been looking for a house since January.",
        ],
      },
      {
        en: "Set up",
        fa: "راه‌اندازی کردن",
        meaning: "تأسیس کردن یا آماده و نصب کردن یک چیز",
        examples: [
          "Let's set up a meeting for Thursday.",
          "He set up his own company in 2019.",
          "We set up the tent just before it rained.",
        ],
      },
      {
        en: "Take care of",
        fa: "مراقبت کردن از",
        meaning: "رسیدگی کردن به کسی یا چیزی و مسئولیت آن را پذیرفتن",
        examples: [
          "I'll take care of the booking.",
          "She takes care of her grandmother every weekend.",
          "Take care of yourself while I'm away.",
        ],
      },
      {
        en: "Get along with",
        fa: "کنار آمدن با",
        meaning: "داشتن رابطه‌ای خوب با کسی",
        examples: [
          "She doesn't get along with her new roommate.",
          "How do you get along with your coworkers?",
          "The kids get along with each other very well.",
        ],
      },
      {
        en: "Come up with",
        fa: "به ذهن آوردن",
        meaning: "ارائه دادن یک ایده یا راه‌حل",
        examples: [
          "I can't come up with a good name for it.",
          "She came up with a plan that saved us money.",
          "We need someone who can come up with new ideas.",
        ],
      },
      {
        en: "Run into",
        fa: "برخورد کردن با",
        meaning: "به‌طور تصادفی با کسی روبه‌رو شدن",
        examples: [
          "I ran into an old friend at the station.",
          "We ran into trouble with the delivery.",
          "She ran into him at the supermarket.",
        ],
      },
      {
        en: "Hang out",
        fa: "معاشرت کردن",
        meaning: "با هم وقت گذراندن و معاشرت کردن",
        examples: [
          "We hang out at the park every Friday.",
          "Do you want to hang out this weekend?",
          "They hung out at the café until midnight.",
        ],
      },
      {
        en: "Give in",
        fa: "کوتاه آمدن",
        meaning: "تسلیم شدن در برابر خواسته یا فشار دیگری",
        examples: [
          "After hours of arguing, she gave in.",
          "He gave in to the kids and bought the toy.",
          "Don't give in — your offer is fair.",
        ],
      },
    ],
  },
];

// Pull an idiom (with all its examples) from the categories above.
const findIdiom = (en) =>
  categories.flatMap((c) => c.items).find((i) => i.en === en);

// The six cards featured on the home page.
export const popularIdioms = [
  { ...findIdiom("Break the ice"), accent: "blue" },
  { ...findIdiom("Piece of cake"), accent: "rose" },
  { ...findIdiom("Hit the sack"), accent: "red" },
  { ...findIdiom("Give me some sugar"), accent: "green" },
  { ...findIdiom("Head over heels"), accent: "indigo" },
  { ...findIdiom("Hit the road"), accent: "amber" },
];

export const getCategory = (id) => categories.find((c) => c.id === id);

// Flat list used by search, each entry carrying its category context.
export const allIdioms = categories.flatMap((category) =>
  category.items.map((item) => ({
    ...item,
    accent: item.accent || category.accent,
    categoryId: category.id,
    categoryTitle: category.title,
    categoryPath: category.path,
    emoji: category.emoji,
  })),
);

const searchableFields = (item) => [
  item.en,
  item.fa,
  item.meaning,
  item.example,
];

// Case-insensitive match across the idiom, translation, meaning and example.
export const searchIdioms = (query) => {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return allIdioms.filter((item) =>
    searchableFields(item).some((field) => field.toLowerCase().includes(q)),
  );
};

export const matchesIdiom = (item, query) => {
  const q = query.trim().toLowerCase();
  return (
    !q ||
    searchableFields(item).some((field) => field.toLowerCase().includes(q))
  );
};
