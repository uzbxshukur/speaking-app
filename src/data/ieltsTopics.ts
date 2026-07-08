export interface IELTSWord {
  word: string;
  pos: string;
  definition: string;
  example: string;
}

export interface IELTSIdiom {
  phrase: string;
  meaning: string;
  example: string;
}

export interface IELTSUpgrade {
  original: string;
  replacement: string;
  context: string;
}

export interface IELTSTopic {
  id: number;
  title: string;
  icon: string; // Used to map to Lucide icons
  color: string; // Tailind class for styling cards
  questionTypes: string[];
  vocabulary: IELTSWord[];
  idioms: IELTSIdiom[];
  upgrades: IELTSUpgrade[];
  questions: string[];
}

export const ieltsTopics: IELTSTopic[] = [
  {
    id: 1,
    title: "Environment & Nature",
    icon: "Leaf",
    color: "emerald",
    questionTypes: ["Climate change", "Pollution", "Wildlife", "Parks", "Recycling", "Gardening", "Environmental protection", "Natural disasters", "Green projects", "Renewable energy"],
    vocabulary: [
      { word: "Biodiversity", pos: "noun", definition: "The variety of plant and animal life in a particular habitat.", example: "Protecting local forests is essential for maintaining biodiversity." },
      { word: "Eco-friendly", pos: "adjective", definition: "Not harmful to the environment.", example: "Many people are switching to eco-friendly appliances to save energy." },
      { word: "Deplorable", pos: "adjective", definition: "Very bad or shocking condition.", example: "The levels of plastic pollution in the local river are in a deplorable state." },
      { word: "Mitigate", pos: "verb", definition: "To make something less severe or harmful.", example: "We must take immediate actions to mitigate the effects of global warming." }
    ],
    idioms: [
      { phrase: "A breath of fresh air", meaning: "A clean, refreshing change from the usual routine.", example: "Visiting the national park was a real breath of fresh air after a busy week in the city." },
      { phrase: "Stem the tide", meaning: "To stop or control something that is increasing.", example: "Recycling programs can help stem the tide of plastic waste." }
    ],
    upgrades: [
      { original: "dirty air", replacement: "hazardous smog / severe air pollution", context: "Talking about cities." },
      { original: "very hot", replacement: "scorching / unprecedented heatwaves", context: "Talking about summer or climate." },
      { original: "save animals", replacement: "preserve endangered species", context: "Talking about wildlife." }
    ],
    questions: [
      "What are the main environmental problems in your country?",
      "What can individuals do to help protect the environment?",
      "Do you think climate change is a serious issue? Why?",
      "Are there any national parks or nature reserves in your country?",
      "What is the government doing to tackle pollution?"
    ]
  },
  {
    id: 2,
    title: "People & Relationships",
    icon: "Users",
    color: "blue",
    questionTypes: ["Family", "Friends", "Neighbours", "Colleagues", "Children", "Elderly people", "Famous people", "Role models", "Communication", "Generations"],
    vocabulary: [
      { word: "Amiable", pos: "adjective", definition: "Friendly and pleasant in manner.", example: "My next-door neighbor is an incredibly amiable elderly lady who always smiles." },
      { word: "Kinship", pos: "noun", definition: "A feeling of being close or connected to other people.", example: "Working on team projects helps build a strong sense of kinship among colleagues." },
      { word: "Impart", pos: "verb", definition: "To pass on information, knowledge, or wisdom.", example: "Grandparents love to impart life lessons and cultural values to the younger generation." },
      { word: "Role model", pos: "noun", definition: "A person looked to by others as an example to be imitated.", example: "My high school teacher was my ultimate role model because of her dedication." }
    ],
    idioms: [
      { phrase: "See eye to eye", meaning: "To agree fully with someone.", example: "My siblings and I don't always see eye to eye, but we love each other deeply." },
      { phrase: "Through thick and thin", meaning: "Through good times and difficult times.", example: "A true friend is someone who stands by you through thick and thin." }
    ],
    upgrades: [
      { original: "friendly", replacement: "warm-hearted / approachable / hospitable", context: "Describing people." },
      { original: "like my father", replacement: "look up to / take after my father", context: "Talking about family traits." },
      { original: "get along", replacement: "maintain a harmonious relationship with", context: "Talking about colleagues or friends." }
    ],
    questions: [
      "How important is family in your culture?",
      "What makes a good friend?",
      "How has technology changed the way people maintain relationships?",
      "Do you prefer spending time with family or friends?",
      "What qualities do you value most in a person?"
    ]
  },
  {
    id: 3,
    title: "Education",
    icon: "GraduationCap",
    color: "indigo",
    questionTypes: ["School", "University", "Teachers", "Subjects", "Homework", "Exams", "Online learning", "Skills", "Studying abroad", "Learning languages"],
    vocabulary: [
      { word: "Pedagogical", pos: "adjective", definition: "Relating to the methods and theory of teaching.", example: "Modern schools are adopting innovative pedagogical techniques like game-based learning." },
      { word: "Curriculum", pos: "noun", definition: "The subjects comprising a course of study.", example: "Practical life skills should be integrated into the high school curriculum." },
      { word: "Rote learning", pos: "noun", definition: "Learning by memorization and repetition rather than understanding.", example: "Rote learning is less effective than critical thinking in the long run." },
      { word: "Acquire", pos: "verb", definition: "To obtain a skill or habit.", example: "Studying abroad is an excellent way to acquire a new language naturally." }
    ],
    idioms: [
      { phrase: "Burn the midnight oil", meaning: "To study or work late into the night.", example: "During exam week, almost every student has to burn the midnight oil." },
      { phrase: "Pass with flying colors", meaning: "To succeed or pass a test with very high marks.", example: "If you practice consistently, you will pass your speaking test with flying colors." }
    ],
    upgrades: [
      { original: "very smart", replacement: "highly intelligent / academically gifted", context: "Describing a classmate or teacher." },
      { original: "easy subject", replacement: "straightforward / intellectually accessible", context: "Describing school subjects." },
      { original: "hard test", replacement: "challenging / demanding examination", context: "Describing exams." }
    ],
    questions: [
      "What is the education system like in your country?",
      "Should university education be free for everyone?",
      "How has online learning changed education?",
      "What subjects do you think are most important for children to learn?",
      "Is it better to study alone or in a group?"
    ]
  },
  {
    id: 4,
    title: "Work, Career & Economy",
    icon: "Briefcase",
    color: "violet",
    questionTypes: ["Jobs", "Business", "Money", "Success", "Economy", "Entrepreneurship", "Salaries", "Unemployment", "Remote work", "Work-life balance"],
    vocabulary: [
      { word: "Lucrative", pos: "adjective", definition: "Producing a great deal of profit.", example: "Software engineering is widely considered a highly lucrative career path." },
      { word: "Monotonous", pos: "adjective", definition: "Dull, tedious, and repetitious; lacking in variety.", example: "Doing the exact same office tasks every day can become monotonous." },
      { word: "Work-life balance", pos: "noun", definition: "The division of one's time between work and personal life.", example: "Flexible working hours are crucial for maintaining a healthy work-life balance." },
      { word: "Venture", pos: "noun", definition: "A risky or daring journey or business undertaking.", example: "She decided to leave her corporate job to start a new entrepreneurial venture." }
    ],
    idioms: [
      { phrase: "A double-edged sword", meaning: "A situation that has both positive and negative aspects.", example: "Remote work is a double-edged sword; it saves commuting time but can lead to isolation." },
      { phrase: "Climb the career ladder", meaning: "To make progress in a career, getting higher and more responsible positions.", example: "Many young professionals are eager to climb the corporate career ladder quickly." }
    ],
    upgrades: [
      { original: "make money", replacement: "generate revenue / yield profits", context: "Talking about businesses." },
      { original: "get a job", replacement: "secure employment / land a position", context: "Talking about career entry." },
      { original: "boss", replacement: "employer / supervisor / executive", context: "Talking about management." }
    ],
    questions: [
      "What job do you hope to have in the future?",
      "Is it better to work for a large company or a small one?",
      "How has the economy in your country changed in recent years?",
      "What skills are important for getting a good job?",
      "Do you think people should change jobs frequently?"
    ]
  },
  {
    id: 5,
    title: "Technology & Media",
    icon: "Cpu",
    color: "purple",
    questionTypes: ["AI", "Smartphones", "Computers", "Internet", "Social media", "Television", "News", "Video games", "Online communication", "Future technology"],
    vocabulary: [
      { word: "Ubiquitous", pos: "adjective", definition: "Present, appearing, or found everywhere.", example: "Smartphones have become ubiquitous in modern society." },
      { word: "Revolutionize", pos: "verb", definition: "To change something radically or fundamentally.", example: "Artificial intelligence has the potential to revolutionize medical diagnostics." },
      { word: "Digital detox", pos: "noun", definition: "A period of time during which a person refrains from using electronic devices.", example: "Going on a weekend digital detox is a great way to relieve mental stress." },
      { word: "Obsolescence", pos: "noun", definition: "The process of becoming outdated or no longer useful.", example: "Rapid advancements in technology mean that old computers face quick obsolescence." }
    ],
    idioms: [
      { phrase: "At the cutting edge", meaning: "At the latest or most advanced stage of development.", example: "This tech startup is at the cutting edge of virtual reality research." },
      { phrase: "Behind the times", meaning: "Outdated, old-fashioned, or not keeping up with trends.", example: "Companies that don't adapt to online sales will soon find themselves behind the times." }
    ],
    upgrades: [
      { original: "use phone", replacement: "be glued to screens / constantly check mobile devices", context: "Talking about screen habits." },
      { original: "very fast", replacement: "at an unprecedented pace / rapidly evolving", context: "Talking about tech growth." },
      { original: "change lives", replacement: "fundamentally alter our daily routines", context: "Talking about technology's impact." }
    ],
    questions: [
      "How has technology changed the way people communicate?",
      "What are the advantages and disadvantages of social media?",
      "Do you think people rely too much on their smartphones?",
      "How has the internet changed the way we get news?",
      "What new technology has had the biggest impact on our lives?"
    ]
  },
  {
    id: 6,
    title: "Health & Lifestyle",
    icon: "HeartPulse",
    color: "rose",
    questionTypes: ["Exercise", "Sports", "Diet", "Healthy lifestyle", "Mental health", "Sleep", "Stress", "Hospitals", "Healthcare", "Bad habits"],
    vocabulary: [
      { word: "Sedentary", pos: "adjective", definition: "Tending to spend much time seated; somewhat inactive.", example: "A sedentary lifestyle is one of the leading causes of physical illness today." },
      { word: "Wholesome", pos: "adjective", definition: "Conducive to physical or moral well-being; healthy.", example: "Eating wholesome, home-cooked meals is far better than relying on fast food." },
      { word: "Alleviate", pos: "verb", definition: "To make suffering or a problem less severe.", example: "Regular physical exercise is known to alleviate symptoms of anxiety and stress." },
      { word: "Well-being", pos: "noun", definition: "The state of being comfortable, healthy, or happy.", example: "Mental health is just as important as physical fitness for overall well-being." }
    ],
    idioms: [
      { phrase: "Fit as a fiddle", meaning: "In perfect health or very fit.", example: "My grandfather walks five miles every single morning, so he is as fit as a fiddle." },
      { phrase: "Under the weather", meaning: "Feeling slightly unwell, sick, or tired.", example: "I was feeling a bit under the weather yesterday, so I decided to sleep early." }
    ],
    upgrades: [
      { original: "do sports", replacement: "engage in physical activities / participate in athletic pursuits", context: "Talking about workouts." },
      { original: "good food", replacement: "a nutrient-rich diet / balanced nutrition", context: "Talking about eating habits." },
      { original: "stressed", replacement: "overwhelmed by pressure / highly stressed", context: "Talking about mental state." }
    ],
    questions: [
      "What do you do to stay healthy?",
      "Is it better to exercise indoors or outdoors?",
      "How has the modern lifestyle affected people's health?",
      "What are the most common health problems in your country?",
      "Do you think people are more health\u2011conscious than in the past?"
    ]
  },
  {
    id: 7,
    title: "Home & Daily Life",
    icon: "Home",
    color: "amber",
    questionTypes: ["House", "Apartment", "Hometown", "Daily routine", "Cooking", "Cleaning", "Shopping", "Household chores", "Furniture", "Living alone"],
    vocabulary: [
      { word: "Cozy", pos: "adjective", definition: "Giving a feeling of comfort, warmth, and relaxation.", example: "My living room is small but cozy, especially during the cold winter months." },
      { word: "Domestic", pos: "adjective", definition: "Relating to the running of a home or to family relations.", example: "Sharing domestic chores like washing dishes helps keep family life peaceful." },
      { word: "Sentimental", pos: "adjective", definition: "Of or prompted by feelings of tenderness, sadness, or nostalgia.", example: "I have several sentimental objects in my room, including old family photos." },
      { word: "Sanctuary", pos: "noun", definition: "A place of safety or holy place; a refuge.", example: "After a long exhausting day, my bedroom is my ultimate sanctuary." }
    ],
    idioms: [
      { phrase: "Home sweet home", meaning: "There is no place more comfortable than one's own home.", example: "After traveling abroad for a month, walking back into my house felt like home sweet home." },
      { phrase: "Like clockwork", meaning: "Very regularly and without any interruption or delay.", example: "I wake up at exactly 6 AM every morning, so my routine runs like clockwork." }
    ],
    upgrades: [
      { original: "small house", replacement: "compact yet highly functional apartment", context: "Describing accommodation." },
      { original: "boring routine", replacement: "repetitive daily cycle / monotonous schedule", context: "Talking about days." },
      { original: "buy things", replacement: "purchase household essentials", context: "Talking about shopping." }
    ],
    questions: [
      "What is your home town like?",
      "Do you prefer living in a house or an apartment?",
      "What is your favourite room in your home and why?",
      "How has your neighbourhood changed in recent years?",
      "What do you do in your daily routine?"
    ]
  },
  {
    id: 8,
    title: "Travel & Transport",
    icon: "Plane",
    color: "sky",
    questionTypes: ["Holidays", "Tourism", "Hotels", "Public transport", "Cars", "Cycling", "Air travel", "Traffic", "Cities", "Villages"],
    vocabulary: [
      { word: "Picturesque", pos: "adjective", definition: "Visually attractive, especially in a quaint or pretty style.", example: "We stayed in a picturesque mountain village with breathtaking views." },
      { word: "Itinerary", pos: "noun", definition: "A planned route or journey.", example: "Our travel itinerary includes visiting historic museums and local beaches." },
      { word: "Congestion", pos: "noun", definition: "The state of being overloaded or blocked (especially traffic).", example: "Urban cities suffer from heavy traffic congestion during rush hours." },
      { word: "Commute", pos: "verb", definition: "To travel some distance between one's home and place of work on a regular basis.", example: "I commute to work by train because it is faster than driving through city traffic." }
    ],
    idioms: [
      { phrase: "Cost an arm and a leg", meaning: "To be extremely expensive.", example: "Booking a five-star hotel during the peak tourist season costs an arm and a leg." },
      { phrase: "Hit the road", meaning: "To set out on a journey; depart.", example: "We packed our bags early in the morning because we wanted to hit the road before sunrise." }
    ],
    upgrades: [
      { original: "good place", replacement: "an enchanting destination / highly recommended spot", context: "Describing vacation destinations." },
      { original: "buses and trains", replacement: "public transit systems / public transportation network", context: "Talking about city transit." },
      { original: "traffic jam", replacement: "gridlock / standstill traffic congestion", context: "Talking about cars." }
    ],
    questions: [
      "What are the most popular tourist destinations in your country?",
      "Do you prefer travelling alone or with others?",
      "How has transportation changed in your country?",
      "What is your favourite type of holiday?",
      "Is it better to travel by car, train, or plane?"
    ]
  },
  {
    id: 9,
    title: "Culture & Entertainment",
    icon: "Music",
    color: "pink",
    questionTypes: ["Music", "Movies", "TV shows", "Books", "Art", "Museums", "Festivals", "Traditions", "History", "Cultural events"],
    vocabulary: [
      { word: "Aesthetic", pos: "adjective", definition: "Concerned with beauty or the appreciation of beauty.", example: "The art gallery was designed with a minimalist and modern aesthetic." },
      { word: "Heritage", pos: "noun", definition: "Valued objects and qualities such as historic buildings and cultural traditions passed down from previous generations.", example: "It is crucial to preserve our cultural heritage for future generations." },
      { word: "Compelling", pos: "adjective", definition: "Evoking interest, attention, or admiration in a powerfully irresistible way.", example: "The novel has a compelling plot that keeps readers hooked until the very end." },
      { word: "Custom", pos: "noun", definition: "A traditional and widely accepted way of behaving or doing something.", example: "Greeting elderly people with a bow is an ancient custom in many Asian societies." }
    ],
    idioms: [
      { phrase: "Food for thought", meaning: "Something that provides mental stimulus or encourages deep reflection.", example: "The documentary about cultural history gave us plenty of food for thought." },
      { phrase: "Steal the show", meaning: "To attract the most attention and praise in a performance.", example: "The lead actress put on an extraordinary performance and absolutely stole the show." }
    ],
    upgrades: [
      { original: "nice music", replacement: "soul-stirring melodies / captivating rhythms", context: "Talking about songs." },
      { original: "old history", replacement: "rich historical heritage / ancient historical lineage", context: "Talking about culture." },
      { original: "good book", replacement: "gripping page-turner / highly acclaimed literary masterpiece", context: "Talking about reading." }
    ],
    questions: [
      "What types of music are popular in your country?",
      "Do you prefer watching movies at home or at the cinema?",
      "How has the entertainment industry changed in recent years?",
      "What traditional cultural events are celebrated in your country?",
      "What role does art play in your society?"
    ]
  },
  {
    id: 10,
    title: "Food & Drink",
    icon: "Utensils",
    color: "amber",
    questionTypes: ["Cooking", "Restaurants", "Fast food", "Healthy food", "Traditional food", "Favourite meals", "Coffee", "Tea", "Eating habits", "Street food"],
    vocabulary: [
      { word: "Cuisine", pos: "noun", definition: "A style or method of cooking, especially as characteristic of a particular country or region.", example: "Italian cuisine is famous around the world for its delicious pasta and pizza." },
      { word: "Delectable", pos: "adjective", definition: "Delicious; extremely appetizing.", example: "The chef prepared a delectable chocolate dessert that was out of this world." },
      { word: "Indulge", pos: "verb", definition: "To allow oneself to enjoy the pleasure of something.", example: "On weekends, I like to indulge in sweet treats like cakes and pastries." },
      { word: "Nutritious", pos: "adjective", definition: "Efficient as food; nourishing.", example: "Fresh vegetables are highly nutritious and should be eaten daily." }
    ],
    idioms: [
      { phrase: "An acquired taste", meaning: "Something that you do not like at first, but learn to like after trying it several times.", example: "Spicy street food can be an acquired taste for foreign tourists." },
      { phrase: "My mouth is watering", meaning: "Salivating in anticipation of eating delicious food.", example: "Every time I walk past the local bakery, my mouth starts watering." }
    ],
    upgrades: [
      { original: "delicious", replacement: "mouth-watering / scrumptious / exquisite", context: "Describing food." },
      { original: "cheap restaurant", replacement: "reasonably priced / highly affordable dining spot", context: "Talking about eateries." },
      { original: "eat a lot", replacement: "consume a substantial portion / overindulge in", context: "Talking about eating habits." }
    ],
    questions: [
      "What is the traditional food of your country?",
      "Do you prefer cooking at home or eating out?",
      "How has the way we eat changed in recent years?",
      "What is your favourite type of cuisine?",
      "Is fast food popular in your country?"
    ]
  },
  {
    id: 11,
    title: "Hobbies & Free Time",
    icon: "Compass",
    color: "cyan",
    questionTypes: ["Reading", "Photography", "Drawing", "Gaming", "Collecting", "Watching sports", "Outdoor activities", "Indoor hobbies", "Weekends", "Relaxation"],
    vocabulary: [
      { word: "Recreation", pos: "noun", definition: "Activity done for enjoyment when one is not working.", example: "Playing tennis is my favorite form of weekend recreation." },
      { word: "Unwind", pos: "verb", definition: "To relax after a period of work or tension.", example: "Listening to instrumental music helps me unwind after a demanding day." },
      { word: "Passionate", pos: "adjective", definition: "Having or expressing strong feelings or beliefs.", example: "She is passionate about photography and takes her camera everywhere." },
      { word: "Immersive", pos: "adjective", definition: "Providing deep absorption or involvement.", example: "Modern video games offer highly immersive storytelling experiences." }
    ],
    idioms: [
      { phrase: "Once in a blue moon", meaning: "Very rarely; almost never.", example: "Due to my busy college schedule, I only get to go hiking once in a blue moon." },
      { phrase: "A piece of cake", meaning: "Something that is very easy to do.", example: "To me, baking cookies is a piece of cake because I've done it since childhood." }
    ],
    upgrades: [
      { original: "free time", replacement: "leisure hours / spare time", context: "Talking about relaxation." },
      { original: "like doing", replacement: "derive great pleasure from / am keen on", context: "Describing hobbies." },
      { original: "fun", replacement: "highly entertaining / immensely enjoyable", context: "Describing activities." }
    ],
    questions: [
      "What do you enjoy doing in your free time?",
      "Why is it important to have hobbies?",
      "What hobbies are popular in your country?",
      "Do you prefer indoor or outdoor activities?",
      "How has the way people spend their free time changed?"
    ]
  },
  {
    id: 12,
    title: "Society",
    icon: "Globe",
    color: "teal",
    questionTypes: ["Crime", "Laws", "Volunteering", "Equality", "Community", "Public services", "Safety", "Population", "Urbanisation", "Social problems"],
    vocabulary: [
      { word: "Demographics", pos: "noun", definition: "Statistical data relating to the population and particular groups within it.", example: "The changing demographics of the city show an aging population." },
      { word: "Altruism", pos: "noun", definition: "Disinterested and selfless concern for the well-being of others.", example: "Volunteering at the local hospital is a beautiful act of human altruism." },
      { word: "Marginalized", pos: "adjective", definition: "Treated as insignificant or peripheral.", example: "Public services must do more to support marginalized groups in society." },
      { word: "Urbanization", pos: "noun", definition: "The process of making an area more urban (city-like).", example: "Rapid urbanization has led to a housing shortage in major capitals." }
    ],
    idioms: [
      { phrase: "A bone of contention", meaning: "A subject or issue over which there is continuing disagreement.", example: "Tax policies remain a major bone of contention among political parties." },
      { phrase: "Build bridges", meaning: "To establish friendly relations between groups who have disagreed.", example: "Community projects help build bridges between different ethnic groups." }
    ],
    upgrades: [
      { original: "poor people", replacement: "underprivileged families / economically disadvantaged groups", context: "Discussing social issues." },
      { original: "safe city", replacement: "a secure urban environment with minimal crime rates", context: "Describing cities." },
      { original: "help people", replacement: "lend a helping hand / contribute to community welfare", context: "Talking about volunteering." }
    ],
    questions: [
      "What are the biggest social problems facing your country today?",
      "What can individuals do to help improve society?",
      "Do you think volunteering is important?",
      "How has society changed in the last 50 years?",
      "What makes a good citizen?"
    ]
  },
  {
    id: 13,
    title: "Consumer Life",
    icon: "ShoppingBag",
    color: "orange",
    questionTypes: ["Shopping", "Fashion", "Brands", "Advertising", "Online shopping", "Discounts", "Luxury goods", "Spending habits", "Saving money", "Consumer behaviour"],
    vocabulary: [
      { word: "Impulsive", pos: "adjective", definition: "Acting or done without forethought.", example: "Online advertisements often lead to impulsive shopping purchases." },
      { word: "Exorbitant", pos: "adjective", definition: "Unreasonably high price or charge.", example: "Luxury designer brands charge exorbitant prices for simple t-shirts." },
      { word: "Frugal", pos: "adjective", definition: "Sparing or economical with regard to money or food.", example: "Being frugal during college helped me save money for my future travels." },
      { word: "Brand loyalty", pos: "noun", definition: "The tendency of some consumers to continue buying the same brand.", example: "Apple has created an incredible level of brand loyalty among its users." }
    ],
    idioms: [
      { phrase: "Shop till you drop", meaning: "To go shopping for a very long time until you are exhausted.", example: "On Black Friday, millions of bargain hunters shop till they drop." },
      { phrase: "Buy a pig in a poke", meaning: "To buy something without seeing it or knowing if it is good.", example: "Buying clothing online from unknown sites can feel like buying a pig in a poke." }
    ],
    upgrades: [
      { original: "cheap things", replacement: "discounted items / bargain deals", context: "Talking about sales." },
      { original: "good ads", replacement: "highly persuasive advertising campaigns", context: "Talking about marketing." },
      { original: "buy a lot", replacement: "indulge in excessive consumerism", context: "Talking about spending habits." }
    ],
    questions: [
      "Do you enjoy shopping?",
      "How has online shopping changed the way we buy things?",
      "What do you think about fast fashion?",
      "Are you a careful spender or an impulse buyer?",
      "What brands are popular in your country?"
    ]
  },
  {
    id: 14,
    title: "Personal Development",
    icon: "TrendingUp",
    color: "emerald",
    questionTypes: ["Goals", "Success", "Failure", "Leadership", "Confidence", "Time management", "Decision-making", "Motivation", "Creativity", "Personal growth"],
    vocabulary: [
      { word: "Perseverance", pos: "noun", definition: "Persistence in doing something despite difficulty or delay in achieving success.", example: "Overcoming learning challenges requires continuous perseverance." },
      { word: "Resilience", pos: "noun", definition: "The capacity to recover quickly from difficulties; toughness.", example: "Experiencing failures helps individuals build emotional resilience." },
      { word: "Aspire", pos: "verb", definition: "To direct one's hopes or ambitions toward achieving something.", example: "I aspire to become a fluent English speaker and work in a multinational firm." },
      { word: "Self-discipline", pos: "noun", definition: "The ability to control one's feelings and overcome one's weaknesses.", example: "Time management is impossible without a high level of self-discipline." }
    ],
    idioms: [
      { phrase: "Over the moon", meaning: "Extremely happy; pleased.", example: "When I received my university acceptance letter, I was absolutely over the moon." },
      { phrase: "Rome wasn't built in a day", meaning: "Important work takes time and patience to complete.", example: "Learning to play the piano is difficult, but remember that Rome wasn't built in a day." }
    ],
    upgrades: [
      { original: "get success", replacement: "attain my objectives / achieve milestones", context: "Talking about career and life." },
      { original: "unhappy", replacement: "deeply disappointed / utterly devastated", context: "Describing failure." },
      { original: "good leader", replacement: "an inspirational figure who leads by example", context: "Talking about leadership." }
    ],
    questions: [
      "What are your goals for the future?",
      "How do you define success?",
      "How do you deal with failure?",
      "What skills do you want to improve?",
      "Why is lifelong learning important?"
    ]
  },
  {
    id: 15,
    title: "Science & Innovation",
    icon: "Atom",
    color: "purple",
    questionTypes: ["Space", "Medicine", "Discoveries", "Inventions", "Robotics", "Biotechnology", "Scientific research", "Future inventions", "Innovation", "Ethics of science"],
    vocabulary: [
      { word: "Breakthrough", pos: "noun", definition: "A sudden, dramatic, and important discovery or development.", example: "Scientists recently made a massive breakthrough in cancer research." },
      { word: "Pioneering", pos: "adjective", definition: "Involving new methods or ideas; ground-breaking.", example: "She conducted pioneering scientific research on renewable solar energy." },
      { word: "Synthesize", pos: "verb", definition: "To combine chemical substances or elements to produce a compound.", example: "Pharmaceutical companies use laboratories to synthesize life-saving medicines." },
      { word: "Invaluable", pos: "adjective", definition: "Extremely useful; indispensable.", example: "Modern computer databases are an invaluable tool for global scientific collaboration." }
    ],
    idioms: [
      { phrase: "Once in a lifetime", meaning: "An exceptionally rare opportunity or event.", example: "Witnessing a total solar eclipse is a once-in-a-lifetime experience for many." },
      { phrase: "The brain behind", meaning: "The person responsible for a creative idea or plan.", example: "He was the brain behind the automated robotic system used in the factory." }
    ],
    upgrades: [
      { original: "new things", replacement: "cutting-edge inventions / revolutionary innovations", context: "Talking about tech." },
      { original: "very useful", replacement: "of paramount importance / highly beneficial", context: "Talking about medical discoveries." },
      { original: "space travel", replacement: "extraterrestrial exploration / space expeditions", context: "Talking about space." }
    ],
    questions: [
      "What scientific discoveries have had the biggest impact?",
      "Should governments spend more on space exploration?",
      "How has medicine advanced in recent decades?",
      "What role does science play in everyday life?",
      "Are there any scientific fields you find particularly interesting?"
    ]
  },
  {
    id: 16,
    title: "Animals",
    icon: "PawPrint",
    color: "amber",
    questionTypes: ["Pets", "Zoos", "Wildlife", "Animal protection", "Endangered species", "Farming animals"],
    vocabulary: [
      { word: "Habitat", pos: "noun", definition: "The natural home or environment of an animal, plant, or other organism.", example: "Deforestation destroys the natural habitat of hundreds of wildlife species." },
      { word: "Domesticated", pos: "adjective", definition: "Tame and kept as a pet or on a farm.", example: "Dogs were one of the first domesticated animals in human history." },
      { word: "Poaching", pos: "noun", definition: "The illegal practice of trespassing on private land to hunt or steal game.", example: "Poaching continues to threaten endangered populations of elephants and rhinos." },
      { word: "Fauna", pos: "noun", definition: "The animals of a particular region, habitat, or geological period.", example: "Australia is famous for its unique fauna, including kangaroos and koalas." }
    ],
    idioms: [
      { phrase: "A fish out of water", meaning: "A person in a completely unfamiliar or uncomfortable situation.", example: "When I first moved to the large capital city, I felt like a fish out of water." },
      { phrase: "Let the cat out of the bag", meaning: "To reveal a secret, usually accidentally.", example: "We planned a surprise birthday party for our friend, but my cousin let the cat out of the bag." }
    ],
    upgrades: [
      { original: "wild animals", replacement: "undomesticated creatures / native wildlife", context: "Talking about nature." },
      { original: "killing animals", replacement: "illegal hunting / slaughter of species", context: "Talking about protection." },
      { original: "pets", replacement: "companion animals / domesticated pets", context: "Describing family pets." }
    ],
    questions: [
      "Do you like animals? Why or why not?",
      "Should animals be kept in zoos?",
      "How can we protect endangered species?",
      "What is your favourite animal and why?",
      "Are pets popular in your country?"
    ]
  },
  {
    id: 17,
    title: "Money & Finance",
    icon: "DollarSign",
    color: "emerald",
    questionTypes: ["Saving", "Investing", "Spending", "Banking", "Financial education", "Personal finance"],
    vocabulary: [
      { word: "Assets", pos: "noun", definition: "An item of property owned by a person or company, regarded as having value.", example: "Investing in real estate is a great way to accumulate stable assets." },
      { word: "Inflation", pos: "noun", definition: "A general increase in prices and fall in the purchasing value of money.", example: "Inflation can make basic household items feel incredibly expensive." },
      { word: "Frugality", pos: "noun", definition: "The quality of being economical with money or food; thriftiness.", example: "Practicing frugality is key to building substantial savings over time." },
      { word: "Allocate", pos: "verb", definition: "To distribute resources or duties for a particular purpose.", example: "It is wise to allocate a portion of your salary to retirement investments." }
    ],
    idioms: [
      { phrase: "Rainy day", meaning: "A future time when money might be unexpectedly needed due to difficulties.", example: "You should always set aside some money every month for a rainy day." },
      { phrase: "Make ends meet", meaning: "To have just enough money to pay for the things that you need.", example: "With rising living costs, many low-income families struggle to make ends meet." }
    ],
    upgrades: [
      { original: "save money", replacement: "accumulate savings / build a financial cushion", context: "Talking about finance." },
      { original: "rich people", replacement: "affluent individuals / wealthy segments of society", context: "Talking about income." },
      { original: "spend money", replacement: "expend capital / make purchases", context: "Talking about buying habits." }
    ],
    questions: [
      "Is it important to save money?",
      "What are the best ways to manage personal finances?",
      "How do you decide what to spend your money on?",
      "Should financial education be taught in schools?",
      "How has the cost of living changed in your country?"
    ]
  },
  {
    id: 18,
    title: "Global Issues",
    icon: "ShieldAlert",
    color: "red",
    questionTypes: ["Poverty", "Globalisation", "Migration", "Climate policies", "International cooperation", "World challenges"],
    vocabulary: [
      { word: "Globalized", pos: "adjective", definition: "Developed to operate international scale.", example: "We live in a highly globalized economy where products are shipped worldwide." },
      { word: "Poverty line", pos: "noun", definition: "The minimum level of income deemed adequate in a particular country.", example: "Millions of individuals still live below the global poverty line." },
      { word: "Cooperation", pos: "noun", definition: "The process of working together to the same end.", example: "Climate change can only be solved through strong international cooperation." },
      { word: "Displacement", pos: "noun", definition: "The forcing of people to leave their home, especially because of war or natural disasters.", example: "Regional conflicts lead to the mass displacement of innocent civilians." }
    ],
    idioms: [
      { phrase: "A hard nut to crack", meaning: "A difficult problem to solve or a hard person to deal with.", example: "Eradicating global poverty is an incredibly hard nut to crack." },
      { phrase: "In the long run", meaning: "Over a long period of time; eventually.", example: "Investing in renewable energy will save trillions of dollars in the long run." }
    ],
    upgrades: [
      { original: "big problems", replacement: "pressing global challenges / monumental crises", context: "Talking about issues." },
      { original: "moving to countries", replacement: "migrating to foreign nations / transnational migration", context: "Talking about geography." },
      { original: "stop pollution", replacement: "curb carbon emissions / implement stringent climate policies", context: "Talking about politics." }
    ],
    questions: [
      "What is the most serious global problem today?",
      "How can countries work together to solve problems?",
      "What is your opinion on globalisation?",
      "Should wealthy countries help poorer ones?",
      "How has migration affected your country?"
    ]
  },
  {
    id: 19,
    title: "Events & Celebrations",
    icon: "PartyPopper",
    color: "amber",
    questionTypes: ["Birthdays", "Weddings", "National holidays", "Religious festivals", "Family celebrations", "Public events"],
    vocabulary: [
      { word: "Festivity", pos: "noun", definition: "The activities and celebrations associated with a holiday or festival.", example: "The streets were filled with music and joy during the New Year festivities." },
      { word: "Commemorate", pos: "verb", definition: "To recall and show respect for someone or something in a ceremony.", example: "National holidays are often held to commemorate historic heroes." },
      { word: "Solemn", pos: "adjective", definition: "Formal and dignified; serious.", example: "While weddings are joyous, they also involve solemn vows between couples." },
      { word: "Jubilant", pos: "adjective", definition: "Feeling or expressing great happiness and triumph.", example: "The crowd was jubilant when their national sports team won the championship." }
    ],
    idioms: [
      { phrase: "Paint the town red", meaning: "To go out and enjoy oneself flamboyantly; celebrate.", example: "After completing our final university exams, we decided to paint the town red." },
      { phrase: "On cloud nine", meaning: "Extremely happy; ecstatic.", example: "When she accepted his wedding proposal, he was on cloud nine for weeks." }
    ],
    upgrades: [
      { original: "party", replacement: "grand celebration / joyful gathering", context: "Describing events." },
      { original: "happy people", replacement: "jubilant crowds / ecstatic attendees", context: "Describing celebrations." },
      { original: "have fun", replacement: "partake in the festivities / enjoy ourselves thoroughly", context: "Talking about actions." }
    ],
    questions: [
      "What is the most important celebration in your country?",
      "How do you celebrate your birthday?",
      "What traditional ceremonies are still practised in your country?",
      "Do you prefer big celebrations or quiet gatherings?",
      "How has the way we celebrate changed in recent years?"
    ]
  },
  {
    id: 20,
    title: "Communication",
    icon: "MessageSquareText",
    color: "blue",
    questionTypes: ["Face-to-face communication", "Phone calls", "Messaging", "Emails", "Public speaking", "Foreign languages"],
    vocabulary: [
      { word: "Articulate", pos: "adjective", definition: "Having or showing the ability to speak fluently and coherently.", example: "A good politician must be highly articulate and clear during debates." },
      { word: "Non-verbal", pos: "adjective", definition: "Not involving or using words or speech (e.g. body language).", example: "Gestures and eye contact are vital forms of non-verbal communication." },
      { word: "Misinterpret", pos: "verb", definition: "To understand or explain something incorrectly.", example: "Text messages can be easily misinterpreted because they lack vocal tone." },
      { word: "Proficiency", pos: "noun", definition: "A high degree of competence or skill; expertise.", example: "Attaining proficiency in a foreign language requires hours of active practice." }
    ],
    idioms: [
      { phrase: "Beat around the bush", meaning: "To avoid talking about what is important; fail to come to the point.", example: "In IELTS Speaking, do not beat around the bush; answer the question directly first." },
      { phrase: "Get the message across", meaning: "To manage to make someone understand what you are trying to say.", example: "Using simple and clear language helps you get your message across effectively." }
    ],
    upgrades: [
      { original: "talk directly", replacement: "engage in face-to-face interaction", context: "Talking about speaking styles." },
      { original: "good speech", replacement: "an eloquent and highly persuasive presentation", context: "Describing talks." },
      { original: "speak English", replacement: "express oneself articulately in the English language", context: "Talking about language learning." }
    ],
    questions: [
      "How has communication changed in your lifetime?",
      "What is your preferred method of communication?",
      "What are the advantages of face\u2011to\u2011face communication?",
      "Do you think people communicate differently online than offline?",
      "How can we communicate more effectively?"
    ]
  }
];
