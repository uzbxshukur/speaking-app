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

export interface IELTSUsefulExpression {
  expression: string;
  example: string;
}

export interface IELTSCueCard {
  title: string;
  bulletPoints: string[];
}

export interface IELTSTopic {
  id: number;
  title: string;
  icon: string; // Used to map to Lucide icons
  color: string; // Tailwind class for styling cards
  questionTypes: string[];
  vocabulary: IELTSWord[];
  idioms: IELTSIdiom[];
  upgrades: IELTSUpgrade[];
  usefulExpressions: IELTSUsefulExpression[];
  part1Questions: string[];
  part2CueCard: IELTSCueCard;
  part3Questions: string[];
  questions: string[]; // Full combined list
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
    usefulExpressions: [
      { expression: "a pressing issue", example: "Climate change is a pressing issue that requires immediate action." },
      { expression: "raise public awareness", example: "Campaigns like this are essential to raise public awareness about pollution." },
      { expression: "make a conscious effort to...", example: "I try to make a conscious effort to reduce my plastic use." },
      { expression: "the impact on the environment", example: "We need to consider the impact on the environment before making decisions." },
      { expression: "sustainable alternatives", example: "There are many sustainable alternatives to single-use plastics now." },
      { expression: "From my perspective,...", example: "From my perspective, governments should invest more in renewable energy." },
      { expression: "a significant contribution", example: "Even small actions can make a significant contribution to protecting nature." },
      { expression: "it's a real concern", example: "Air quality in big cities is a real concern for many people." }
    ],
    part1Questions: [
      "Are you concerned about the environment?",
      "What do you think is the most serious environmental problem today?",
      "Do you think individuals can make a difference to the environment?",
      "Have you ever taken part in any environmental activities?",
      "Do you recycle things at home?",
      "What kind of pollution is most common in your city?",
      "Do you think the weather has changed in your country in recent years?",
      "Would you like to live in a place with lots of nature?",
      "Do you think people in your country care about protecting the environment?",
      "What do you think the government should do to protect nature?",
      "Do you enjoy spending time in natural places like parks or forests?",
      "Is there any environmental issue you feel particularly strongly about?"
    ],
    part2CueCard: {
      title: "Describe an environmental problem that you think is important.",
      bulletPoints: [
        "what the problem is",
        "what causes it",
        "what effects it has",
        "and explain why you think it's important to solve it."
      ]
    },
    part3Questions: [
      "Why do you think some people don't care about environmental issues?",
      "Should environmental education be compulsory in schools? Why/Why not?",
      "What role should large companies play in protecting the environment?",
      "How has technology helped or harmed the environment?",
      "Do you think the environmental situation will improve in the future?"
    ],
    questions: [
      "Are you concerned about the environment?",
      "What do you think is the most serious environmental problem today?",
      "Do you think individuals can make a difference to the environment?",
      "Have you ever taken part in any environmental activities?",
      "Do you recycle things at home?",
      "What kind of pollution is most common in your city?",
      "Do you think the weather has changed in your country in recent years?",
      "Would you like to live in a place with lots of nature?",
      "Do you think people in your country care about protecting the environment?",
      "What do you think the government should do to protect nature?",
      "Do you enjoy spending time in natural places like parks or forests?",
      "Is there any environmental issue you feel particularly strongly about?",
      "Describe an environmental problem that you think is important.",
      "Why do you think some people don't care about environmental issues?",
      "Should environmental education be compulsory in schools? Why/Why not?",
      "What role should large companies play in protecting the environment?",
      "How has technology helped or harmed the environment?",
      "Do you think the environmental situation will improve in the future?"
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
    usefulExpressions: [
      { expression: "a close-knit family", example: "We're a close-knit family and we always support each other." },
      { expression: "someone I can rely on", example: "My best friend is someone I can rely on in any situation." },
      { expression: "we get on really well", example: "We get on really well despite having very different personalities." },
      { expression: "maintain a strong bond", example: "We make an effort to maintain a strong bond even though we live far apart." },
      { expression: "have a lot in common", example: "We have a lot in common, which is why we became friends so quickly." },
      { expression: "drift apart", example: "It's sad but sometimes friends drift apart as they get older." },
      { expression: "a supportive environment", example: "My family has always provided a supportive environment for me." },
      { expression: "What stands out most about...", example: "What stands out most about my relationship with my sister is how much we trust each other." }
    ],
    part1Questions: [
      "Do you have a large family or a small family?",
      "How often do you see your extended family?",
      "Who are you closest to in your family?",
      "Do you prefer spending time with family or friends?",
      "What do you usually do when you meet up with friends?",
      "Do you have friends from different countries?",
      "How do you stay in touch with your friends?",
      "What qualities do you look for in a friend?",
      "Do you think it's easy to make friends as an adult?",
      "Do you get along well with your neighbours?",
      "Have you ever fallen out with a close friend?",
      "What makes a good family relationship?"
    ],
    part2CueCard: {
      title: "Describe a close friend you have known for a long time.",
      bulletPoints: [
        "who this person is",
        "how you met",
        "what you usually do together",
        "and explain why you value this friendship."
      ]
    },
    part3Questions: [
      "Why do some friendships last a lifetime while others don't?",
      "How has technology changed the way people make and maintain friends?",
      "Is it important to have friends who are different from you?",
      "Do you think people can be friends with their colleagues?",
      "What qualities are most important in a long-term friendship?"
    ],
    questions: [
      "Do you have a large family or a small family?",
      "How often do you see your extended family?",
      "Who are you closest to in your family?",
      "Do you prefer spending time with family or friends?",
      "What do you usually do when you meet up with friends?",
      "Do you have friends from different countries?",
      "How do you stay in touch with your friends?",
      "What qualities do you look for in a friend?",
      "Do you think it's easy to make friends as an adult?",
      "Do you get along well with your neighbours?",
      "Have you ever fallen out with a close friend?",
      "What makes a good family relationship?",
      "Describe a close friend you have known for a long time.",
      "Why do some friendships last a lifetime while others don't?",
      "How has technology changed the way people make and maintain friends?",
      "Is it important to have friends who are different from you?",
      "Do you think people can be friends with their colleagues?",
      "What qualities are most important in a long-term friendship?"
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
    usefulExpressions: [
      { expression: "a well-rounded education", example: "Schools should aim to provide a well-rounded education." },
      { expression: "develop critical thinking skills", example: "A good education helps you develop critical thinking skills." },
      { expression: "practical application", example: "It's important to understand the practical application of what you learn." },
      { expression: "an invaluable experience", example: "Studying abroad was an invaluable experience for me." },
      { expression: "lifelong learning", example: "I believe in lifelong learning and I'm always trying to pick up new skills." },
      { expression: "tailor to individual needs", example: "Education should be tailored to individual needs as much as possible." },
      { expression: "I'm inclined to believe that...", example: "I'm inclined to believe that experience is more valuable than qualifications." },
      { expression: "a solid foundation", example: "A good primary education provides a solid foundation for the future." }
    ],
    part1Questions: [
      "Did you enjoy school when you were a child?",
      "What was your favourite subject at school?",
      "Who was your favourite teacher? Why?",
      "Do you think homework is important?",
      "Are you still studying now?",
      "Do you prefer studying alone or with other people?",
      "What do you think is the most important subject for children to learn?",
      "Should students be taught practical skills at school?",
      "How has education changed since your parents were at school?",
      "Do you think university education is essential for success?",
      "What's the best way to learn a new skill?",
      "Do you think online learning is as effective as traditional learning?"
    ],
    part2CueCard: {
      title: "Describe a teacher who had a positive influence on your life.",
      bulletPoints: [
        "who this teacher was",
        "what subject they taught",
        "what they did that was special",
        "and explain why they were so influential."
      ]
    },
    part3Questions: [
      "Do you think the education system in your country prepares students well for work?",
      "Should students be allowed to choose their own subjects?",
      "What role should parents play in their children's education?",
      "How will technology change education in the future?",
      "Is it better to specialise early or get a broad education?"
    ],
    questions: [
      "Did you enjoy school when you were a child?",
      "What was your favourite subject at school?",
      "Who was your favourite teacher? Why?",
      "Do you think homework is important?",
      "Are you still studying now?",
      "Do you prefer studying alone or with other people?",
      "What do you think is the most important subject for children to learn?",
      "Should students be taught practical skills at school?",
      "How has education changed since your parents were at school?",
      "Do you think university education is essential for success?",
      "What's the best way to learn a new skill?",
      "Do you think online learning is as effective as traditional learning?",
      "Describe a teacher who had a positive influence on your life.",
      "Do you think the education system in your country prepares students well for work?",
      "Should students be allowed to choose their own subjects?",
      "What role should parents play in their children's education?",
      "How will technology change education in the future?",
      "Is it better to specialise early or get a broad education?"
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
    usefulExpressions: [
      { expression: "a demanding job", example: "I have a demanding job, but I find it very rewarding." },
      { expression: "strike a healthy work-life balance", example: "It's important to strike a healthy work-life balance." },
      { expression: "career prospects", example: "I chose this field because of the excellent career prospects." },
      { expression: "gain valuable experience", example: "My first job helped me gain valuable experience." },
      { expression: "job satisfaction", example: "Job satisfaction is more important to me than a high salary." },
      { expression: "work under pressure", example: "I've learned to work under pressure and meet tight deadlines." },
      { expression: "a steep learning curve", example: "Starting a new job always involves a steep learning curve." },
      { expression: "I'd argue that...", example: "I'd argue that creativity is just as important as technical skills." }
    ],
    part1Questions: [
      "Do you work or are you a student?",
      "What do you do for a living?",
      "Do you enjoy your job?",
      "What do you like most about your work?",
      "What's a typical day like for you at work?",
      "Would you like to change your job in the future?",
      "Do you think it's important to have a job you enjoy?",
      "Is it better to work for a big company or a small one?",
      "Do you think people work too hard nowadays?",
      "Would you like to start your own business one day?",
      "What skills are most important for success in the workplace?",
      "Do you think people will work less in the future?"
    ],
    part2CueCard: {
      title: "Describe a job you would like to try in the future.",
      bulletPoints: [
        "what the job is",
        "what skills it requires",
        "why you are interested in it",
        "and explain whether you think you would be good at it."
      ]
    },
    part3Questions: [
      "Why do some people change careers multiple times in their life?",
      "Will artificial intelligence replace many jobs in the future?",
      "Should university education focus on preparing students for specific careers?",
      "What makes a good leader in the workplace?",
      "Is it better to work from home or in an office?"
    ],
    questions: [
      "Do you work or are you a student?",
      "What do you do for a living?",
      "Do you enjoy your job?",
      "What do you like most about your work?",
      "What's a typical day like for you at work?",
      "Would you like to change your job in the future?",
      "Do you think it's important to have a job you enjoy?",
      "Is it better to work for a big company or a small one?",
      "Do you think people work too hard nowadays?",
      "Would you like to start your own business one day?",
      "What skills are most important for success in the workplace?",
      "Do you think people will work less in the future?",
      "Describe a job you would like to try in the future.",
      "Why do some people change careers multiple times in their life?",
      "Will artificial intelligence replace many jobs in the future?",
      "Should university education focus on preparing students for specific careers?",
      "What makes a good leader in the workplace?",
      "Is it better to work from home or in an office?"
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
    usefulExpressions: [
      { expression: "an integral part of daily life", example: "Technology has become an integral part of daily life." },
      { expression: "stay connected", example: "Social media helps me stay connected with friends and family." },
      { expression: "rapid pace of change", example: "The rapid pace of change in technology can be overwhelming." },
      { expression: "a double-edged sword", example: "Social media is a double-edged sword – it connects us but also has downsides." },
      { expression: "rely heavily on...", example: "I rely heavily on my phone for everything from work to entertainment." },
      { expression: "digital literacy", example: "Digital literacy is becoming increasingly important in the workplace." },
      { expression: "has revolutionised the way we...", example: "The internet has revolutionised the way we access information." },
      { expression: "It strikes me that...", example: "It strikes me that people are becoming more dependent on technology." }
    ],
    part1Questions: [
      "How often do you use the internet?",
      "What do you use your smartphone for most?",
      "Do you think you spend too much time on screens?",
      "What's your favourite app? Why?",
      "Do you prefer watching TV or streaming online?",
      "How has technology changed the way you communicate?",
      "Do you think social media has a positive or negative effect on society?",
      "Are you interested in new technology?",
      "What piece of technology could you not live without?",
      "Do you think children should have limited screen time?",
      "How do you stay up to date with news?",
      "Do you think technology makes life easier or more complicated?"
    ],
    part2CueCard: {
      title: "Describe a piece of technology that you find very useful.",
      bulletPoints: [
        "what it is",
        "how you use it",
        "why you find it useful",
        "and explain how it has changed your life."
      ]
    },
    part3Questions: [
      "Do you think technology makes people more isolated from each other?",
      "Should governments regulate the use of artificial intelligence?",
      "How has technology affected the way young people learn?",
      "Will technology solve the world's biggest problems?",
      "What are the dangers of relying too much on technology?"
    ],
    questions: [
      "How often do you use the internet?",
      "What do you use your smartphone for most?",
      "Do you think you spend too much time on screens?",
      "What's your favourite app? Why?",
      "Do you prefer watching TV or streaming online?",
      "How has technology changed the way you communicate?",
      "Do you think social media has a positive or negative effect on society?",
      "Are you interested in new technology?",
      "What piece of technology could you not live without?",
      "Do you think children should have limited screen time?",
      "How do you stay up to date with news?",
      "Do you think technology makes life easier or more complicated?",
      "Describe a piece of technology that you find very useful.",
      "Do you think technology makes people more isolated from each other?",
      "Should governments regulate the use of artificial intelligence?",
      "How has technology affected the way young people learn?",
      "Will technology solve the world's biggest problems?",
      "What are the dangers of relying too much on technology?"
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
    usefulExpressions: [
      { expression: "adopt a healthier lifestyle", example: "I've been trying to adopt a healthier lifestyle recently." },
      { expression: "maintain a balanced diet", example: "It's important to maintain a balanced diet and exercise regularly." },
      { expression: "boost my immune system", example: "Eating well and sleeping enough helps boost my immune system." },
      { expression: "a sedentary lifestyle", example: "Many office workers lead a sedentary lifestyle, which is not ideal." },
      { expression: "take regular exercise", example: "I make sure to take regular exercise, even if it's just a short walk." },
      { expression: "mental well-being", example: "Physical health and mental well-being are closely connected." },
      { expression: "an essential part of my routine", example: "Exercise has become an essential part of my daily routine." },
      { expression: "To be perfectly honest,...", example: "To be perfectly honest, I don't always eat as healthily as I should." }
    ],
    part1Questions: [
      "Do you consider yourself a healthy person?",
      "What do you do to stay healthy?",
      "Do you exercise regularly? What kind?",
      "What's your favourite healthy food?",
      "Do you think you eat too much junk food?",
      "How much sleep do you usually get?",
      "Do you think stress is a big problem for people nowadays?",
      "What do you do to relax?",
      "Do you think people in your country are becoming more health-conscious?",
      "Have you ever tried to change your diet?",
      "Do you prefer exercising alone or with others?",
      "What's the most important thing for good health?"
    ],
    part2CueCard: {
      title: "Describe something you do to stay healthy.",
      bulletPoints: [
        "what you do",
        "how often you do it",
        "why you started doing it",
        "and explain how it benefits you."
      ]
    },
    part3Questions: [
      "Why do you think so many people struggle to stay healthy?",
      "Should governments do more to encourage healthy living?",
      "Is it more important to eat well or to exercise?",
      "How has modern life made it harder to stay healthy?",
      "Do you think people will be healthier in the future?"
    ],
    questions: [
      "Do you consider yourself a healthy person?",
      "What do you do to stay healthy?",
      "Do you exercise regularly? What kind?",
      "What's your favourite healthy food?",
      "Do you think you eat too much junk food?",
      "How much sleep do you usually get?",
      "Do you think stress is a big problem for people nowadays?",
      "What do you do to relax?",
      "Do you think people in your country are becoming more health-conscious?",
      "Have you ever tried to change your diet?",
      "Do you prefer exercising alone or with others?",
      "What's the most important thing for good health?",
      "Describe something you do to stay healthy.",
      "Why do you think so many people struggle to stay healthy?",
      "Should governments do more to encourage healthy living?",
      "Is it more important to eat well or to exercise?",
      "How has modern life made it harder to stay healthy?",
      "Do you think people will be healthier in the future?"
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
    usefulExpressions: [
      { expression: "a cosy atmosphere", example: "My home has a cosy atmosphere that I really appreciate." },
      { expression: "a place to unwind", example: "I like to have a place to unwind after a long day." },
      { expression: "day-to-day life", example: "In my day-to-day life, I try to keep things simple." },
      { expression: "feel at home", example: "It's important to feel at home in the place where you live." },
      { expression: "a sense of belonging", example: "My hometown gives me a sense of belonging." },
      { expression: "the hustle and bustle", example: "I enjoy the hustle and bustle of city life, but I also appreciate peace." },
      { expression: "make the most of my time", example: "I try to make the most of my time at home by relaxing and recharging." },
      { expression: "What stands out most about...", example: "What stands out most about my apartment is the natural light." }
    ],
    part1Questions: [
      "Where do you live now?",
      "Can you describe your home?",
      "What's your favourite room in your house? Why?",
      "Do you live in a house or an apartment?",
      "Would you like to live somewhere different in the future?",
      "What do you usually do at home in your free time?",
      "Do you enjoy doing housework?",
      "What's your typical daily routine?",
      "Do you prefer to wake up early or late?",
      "What do you do in the evenings after work or study?",
      "How has your daily routine changed recently?",
      "Is there anything you would change about your home?"
    ],
    part2CueCard: {
      title: "Describe your ideal home.",
      bulletPoints: [
        "where it would be located",
        "what it would look like",
        "what features it would have",
        "and explain why it would be your ideal home."
      ]
    },
    part3Questions: [
      "Why do some people prefer city living while others prefer the countryside?",
      "How has the way people live changed in the last 50 years?",
      "Do you think home ownership is important?",
      "What makes a neighbourhood a good place to live?",
      "Will the way we live change significantly in the future?"
    ],
    questions: [
      "Where do you live now?",
      "Can you describe your home?",
      "What's your favourite room in your house? Why?",
      "Do you live in a house or an apartment?",
      "Would you like to live somewhere different in the future?",
      "What do you usually do at home in your free time?",
      "Do you enjoy doing housework?",
      "What's your typical daily routine?",
      "Do you prefer to wake up early or late?",
      "What do you do in the evenings after work or study?",
      "How has your daily routine changed recently?",
      "Is there anything you would change about your home?",
      "Describe your ideal home.",
      "Why do some people prefer city living while others prefer the countryside?",
      "How has the way people live changed in the last 50 years?",
      "Do you think home ownership is important?",
      "What makes a neighbourhood a good place to live?",
      "Will the way we live change significantly in the future?"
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
    usefulExpressions: [
      { expression: "broaden my horizons", example: "Travelling helps broaden my horizons and see the world differently." },
      { expression: "get away from it all", example: "I love to get away from it all and explore new places." },
      { expression: "a once-in-a-lifetime experience", example: "Visiting the Great Wall was a once-in-a-lifetime experience." },
      { expression: "public transport network", example: "The public transport network in my city is quite efficient." },
      { expression: "off the beaten track", example: "I prefer to go off the beaten track and discover hidden gems." },
      { expression: "immerse myself in the culture", example: "I like to immerse myself in the culture when I travel." },
      { expression: "a well-deserved break", example: "Travel is a well-deserved break from the daily routine." },
      { expression: "What I enjoy most about...", example: "What I enjoy most about travelling is trying new food." }
    ],
    part1Questions: [
      "Do you enjoy travelling?",
      "What's the best place you've ever visited?",
      "Where would you like to travel to in the future?",
      "Do you prefer travelling alone or with others?",
      "What kind of transport do you use most often?",
      "Do you enjoy long journeys?",
      "Do you prefer travelling by car, train, or plane?",
      "How often do you travel for work or study?",
      "What do you usually do during a long journey?",
      "Do you think it's important to travel to other countries?",
      "What's your favourite way to spend a holiday?",
      "Do you prefer planning trips in advance or being spontaneous?"
    ],
    part2CueCard: {
      title: "Describe a memorable trip you have taken.",
      bulletPoints: [
        "where you went",
        "who you went with",
        "what you did there",
        "and explain why it was so memorable."
      ]
    },
    part3Questions: [
      "Why do you think people travel more now than in the past?",
      "What are the negative effects of mass tourism?",
      "Should people travel more within their own country?",
      "How has technology changed the way we travel?",
      "What makes a travel experience truly memorable?"
    ],
    questions: [
      "Do you enjoy travelling?",
      "What's the best place you've ever visited?",
      "Where would you like to travel to in the future?",
      "Do you prefer travelling alone or with others?",
      "What kind of transport do you use most often?",
      "Do you enjoy long journeys?",
      "Do you prefer travelling by car, train, or plane?",
      "How often do you travel for work or study?",
      "What do you usually do during a long journey?",
      "Do you think it's important to travel to other countries?",
      "What's your favourite way to spend a holiday?",
      "Do you prefer planning trips in advance or being spontaneous?",
      "Describe a memorable trip you have taken.",
      "Why do you think people travel more now than in the past?",
      "What are the negative effects of mass tourism?",
      "Should people travel more within their own country?",
      "How has technology changed the way we travel?",
      "What makes a travel experience truly memorable?"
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
    usefulExpressions: [
      { expression: "a wide range of genres", example: "I listen to a wide range of genres, from classical to pop." },
      { expression: "escape from reality", example: "Movies are a great way to escape from reality for a while." },
      { expression: "culturally enriching", example: "Visiting museums and galleries is a culturally enriching experience." },
      { expression: "a guilty pleasure", example: "Watching reality TV is a bit of a guilty pleasure for me." },
      { expression: "appreciate the arts", example: "I've always appreciated the arts, especially music and painting." },
      { expression: "something for everyone", example: "There's something for everyone in a good film festival." },
      { expression: "I'm really into...", example: "I'm really into photography, so I spend a lot of time taking photos." },
      { expression: "a particularly memorable performance", example: "I saw a particularly memorable performance of a play last year." }
    ],
    part1Questions: [
      "What kind of music do you like?",
      "Do you play any musical instruments?",
      "How often do you watch movies?",
      "What's your favourite film genre?",
      "Do you prefer watching movies at home or in the cinema?",
      "What TV shows do you enjoy watching?",
      "Do you think it's important to understand your country's culture?",
      "Have you ever been to a live concert or performance?",
      "Do you like traditional music from your country?",
      "What do you do to relax and entertain yourself?",
      "Do you think people watch too much TV nowadays?",
      "Is there a cultural event you would like to experience?"
    ],
    part2CueCard: {
      title: "Describe a film or TV show that you really enjoyed.",
      bulletPoints: [
        "what it was",
        "what it was about",
        "who you watched it with",
        "and explain why you enjoyed it so much."
      ]
    },
    part3Questions: [
      "Why do some films become more popular than others?",
      "Do you think traditional culture is being lost in the modern world?",
      "Should governments fund the arts?",
      "How has streaming changed the entertainment industry?",
      "Is it better to watch films in the original language or dubbed?"
    ],
    questions: [
      "What kind of music do you like?",
      "Do you play any musical instruments?",
      "How often do you watch movies?",
      "What's your favourite film genre?",
      "Do you prefer watching movies at home or in the cinema?",
      "What TV shows do you enjoy watching?",
      "Do you think it's important to understand your country's culture?",
      "Have you ever been to a live concert or performance?",
      "Do you like traditional music from your country?",
      "What do you do to relax and entertain yourself?",
      "Do you think people watch too much TV nowadays?",
      "Is there a cultural event you would like to experience?",
      "Describe a film or TV show that you really enjoyed.",
      "Why do some films become more popular than others?",
      "Do you think traditional culture is being lost in the modern world?",
      "Should governments fund the arts?",
      "How has streaming changed the entertainment industry?",
      "Is it better to watch films in the original language or dubbed?"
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
    usefulExpressions: [
      { expression: "a home-cooked meal", example: "There's nothing better than a home-cooked meal shared with family." },
      { expression: "explore different cuisines", example: "I love to explore different cuisines when I travel." },
      { expression: "a real treat", example: "Eating out at a nice restaurant is a real treat for me." },
      { expression: "comfort food", example: "Pasta is my ultimate comfort food." },
      { expression: "fresh, locally sourced ingredients", example: "I prefer restaurants that use fresh, locally sourced ingredients." },
      { expression: "develop a taste for...", example: "I've developed a taste for spicy food over the years." },
      { expression: "food culture", example: "Food culture is an important part of any country's identity." },
      { expression: "It depends on the situation.", example: "It depends on the situation – sometimes I cook, sometimes I eat out." }
    ],
    part1Questions: [
      "What's your favourite food?",
      "Do you enjoy cooking?",
      "What's a typical meal in your country?",
      "Do you prefer eating at home or eating out?",
      "How often do you eat fast food?",
      "Do you like trying new foods?",
      "What's your favourite cuisine?",
      "Do you think people in your country eat healthily?",
      "Are there any foods you don't like?",
      "What's the most unusual thing you've ever eaten?",
      "Do you enjoy having meals with family and friends?",
      "What would you cook for a special occasion?"
    ],
    part2CueCard: {
      title: "Describe a special meal that you remember well.",
      bulletPoints: [
        "what the meal was",
        "where and when you had it",
        "who you were with",
        "and explain why it was so special."
      ]
    },
    part3Questions: [
      "Why has fast food become so popular around the world?",
      "Is it important for children to learn how to cook?",
      "How has the way people eat changed in recent years?",
      "Should schools teach children about healthy eating?",
      "What role does food play in bringing people together?"
    ],
    questions: [
      "What's your favourite food?",
      "Do you enjoy cooking?",
      "What's a typical meal in your country?",
      "Do you prefer eating at home or eating out?",
      "How often do you eat fast food?",
      "Do you like trying new foods?",
      "What's your favourite cuisine?",
      "Do you think people in your country eat healthily?",
      "Are there any foods you don't like?",
      "What's the most unusual thing you've ever eaten?",
      "Do you enjoy having meals with family and friends?",
      "What would you cook for a special occasion?",
      "Describe a special meal that you remember well.",
      "Why has fast food become so popular around the world?",
      "Is it important for children to learn how to cook?",
      "How has the way people eat changed in recent years?",
      "Should schools teach children about healthy eating?",
      "What role does food play in bringing people together?"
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
    usefulExpressions: [
      { expression: "a great way to unwind", example: "Reading is a great way to unwind after a long day." },
      { expression: "pursue a hobby", example: "I try to pursue a hobby that takes my mind off work." },
      { expression: "a creative outlet", example: "Drawing provides a creative outlet for me." },
      { expression: "make the most of my spare time", example: "I try to make the most of my spare time by doing things I enjoy." },
      { expression: "pick up a new skill", example: "I've been thinking about picking up a new skill like photography." },
      { expression: "something to look forward to", example: "Having a hobby gives me something to look forward to." },
      { expression: "recharge my batteries", example: "I need some quiet time to recharge my batteries." },
      { expression: "I'm not much of a...", example: "I'm not much of a sports person, but I enjoy walking." }
    ],
    part1Questions: [
      "What do you like to do in your free time?",
      "Do you have any hobbies?",
      "How much free time do you have each week?",
      "What's a hobby you would like to try?",
      "Do you prefer indoor or outdoor activities?",
      "Did you have any hobbies as a child?",
      "Do you think it's important to have hobbies?",
      "What do you do to relax after a busy day?",
      "Do you prefer spending your free time alone or with others?",
      "Have any of your hobbies changed over the years?",
      "Do you think people have less free time nowadays?",
      "What's the best way to spend a weekend?"
    ],
    part2CueCard: {
      title: "Describe a hobby you enjoy.",
      bulletPoints: [
        "what the hobby is",
        "when you started it",
        "what you do for it",
        "and explain why you enjoy it."
      ]
    },
    part3Questions: [
      "Why do you think hobbies are important for people's well-being?",
      "Do people have different hobbies now than in the past?",
      "Should hobbies be productive or just for fun?",
      "How can people find the time for hobbies in a busy life?",
      "Do you think children should be encouraged to have hobbies?"
    ],
    questions: [
      "What do you like to do in your free time?",
      "Do you have any hobbies?",
      "How much free time do you have each week?",
      "What's a hobby you would like to try?",
      "Do you prefer indoor or outdoor activities?",
      "Did you have any hobbies as a child?",
      "Do you think it's important to have hobbies?",
      "What do you do to relax after a busy day?",
      "Do you prefer spending your free time alone or with others?",
      "Have any of your hobbies changed over the years?",
      "Do you think people have less free time nowadays?",
      "What's the best way to spend a weekend?",
      "Describe a hobby you enjoy.",
      "Why do you think hobbies are important for people's well-being?",
      "Do people have different hobbies now than in the past?",
      "Should hobbies be productive or just for fun?",
      "How can people find the time for hobbies in a busy life?",
      "Do you think children should be encouraged to have hobbies?"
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
    usefulExpressions: [
      { expression: "a safe and secure environment", example: "Everyone deserves to live in a safe and secure environment." },
      { expression: "tackle the root causes", example: "We need to tackle the root causes of crime, not just punish offenders." },
      { expression: "give back to the community", example: "Volunteering is a great way to give back to the community." },
      { expression: "a sense of social responsibility", example: "I believe we all have a sense of social responsibility." },
      { expression: "raise awareness", example: "Campaigns like this help raise awareness about important social issues." },
      { expression: "address the issue", example: "The government needs to address the issue of inequality." },
      { expression: "make a positive contribution", example: "Volunteering allows you to make a positive contribution to society." },
      { expression: "It's a real concern", example: "Rising crime rates are a real concern for many people." }
    ],
    part1Questions: [
      "Do you feel safe in your neighbourhood?",
      "What do you think causes crime?",
      "Do you think the crime rate is increasing in your country?",
      "Should young people be taught about the law at school?",
      "Have you ever volunteered for anything?",
      "Do you think it's important to volunteer in the community?",
      "What kind of volunteer work would you like to do?",
      "Do you think the justice system is fair in your country?",
      "Should people be punished more severely for serious crimes?",
      "How do you think crime can be reduced?",
      "Do you think community service is a good punishment?",
      "What's your opinion on the death penalty?"
    ],
    part2CueCard: {
      title: "Describe a time when you or someone you know helped another person.",
      bulletPoints: [
        "who you helped",
        "what the situation was",
        "what you did",
        "and explain how you felt about it."
      ]
    },
    part3Questions: [
      "Why do some people commit crimes?",
      "Should the justice system focus more on punishment or rehabilitation?",
      "How can communities reduce crime?",
      "Do you think poverty is linked to crime?",
      "What's the most effective way to encourage people to volunteer?"
    ],
    questions: [
      "Do you feel safe in your neighbourhood?",
      "What do you think causes crime?",
      "Do you think the crime rate is increasing in your country?",
      "Should young people be taught about the law at school?",
      "Have you ever volunteered for anything?",
      "Do you think it's important to volunteer in the community?",
      "What kind of volunteer work would you like to do?",
      "Do you think the justice system is fair in your country?",
      "Should people be punished more severely for serious crimes?",
      "How do you think crime can be reduced?",
      "Do you think community service is a good punishment?",
      "What's your opinion on the death penalty?",
      "Describe a time when you or someone you know helped another person.",
      "Why do some people commit crimes?",
      "Should the justice system focus more on punishment or rehabilitation?",
      "How can communities reduce crime?",
      "Do you think poverty is linked to crime?",
      "What's the most effective way to encourage people to volunteer?"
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
    usefulExpressions: [
      { expression: "a retail therapy", example: "Sometimes I go shopping just for a bit of retail therapy." },
      { expression: "value for money", example: "I always look for value for money when I buy something." },
      { expression: "a wise investment", example: "Buying quality clothes can be a wise investment in the long run." },
      { expression: "brand loyalty", example: "I don't really have brand loyalty – I just buy what I like." },
      { expression: "keep up with the latest trends", example: "I try to keep up with the latest trends, but I'm not obsessed." },
      { expression: "a splurge", example: "Every now and then, I allow myself a splurge on something nice." },
      { expression: "online shopping", example: "Online shopping is so convenient, but I miss the experience of browsing in stores." },
      { expression: "It depends on the situation.", example: "It depends on the situation – for everyday items, I prefer online shopping." }
    ],
    part1Questions: [
      "Do you enjoy shopping?",
      "How often do you go shopping?",
      "Do you prefer shopping online or in stores?",
      "What kind of things do you like to buy?",
      "Are you interested in fashion?",
      "What's your favourite clothing brand?",
      "Do you think it's important to follow fashion trends?",
      "Do you prefer to buy expensive, high-quality items or cheaper ones?",
      "How do you decide what to buy?",
      "Do you think advertising influences what you buy?",
      "Have you ever bought something you regret?",
      "What's the best purchase you've ever made?"
    ],
    part2CueCard: {
      title: "Describe something you bought that you were very happy with.",
      bulletPoints: [
        "what you bought",
        "where you bought it",
        "why you bought it",
        "and explain why you were so happy with it."
      ]
    },
    part3Questions: [
      "Why do some people spend a lot of money on designer brands?",
      "How has online shopping changed consumer behaviour?",
      "Should people buy more sustainable products?",
      "Do you think advertising is manipulative?",
      "What makes a product worth spending extra money on?"
    ],
    questions: [
      "Do you enjoy shopping?",
      "How often do you go shopping?",
      "Do you prefer shopping online or in stores?",
      "What kind of things do you like to buy?",
      "Are you interested in fashion?",
      "What's your favourite clothing brand?",
      "Do you think it's important to follow fashion trends?",
      "Do you prefer to buy expensive, high-quality items or cheaper ones?",
      "How do you decide what to buy?",
      "Do you think advertising influences what you buy?",
      "Have you ever bought something you regret?",
      "What's the best purchase you've ever made?",
      "Describe something you bought that you were very happy with.",
      "Why do some people spend a lot of money on designer brands?",
      "How has online shopping changed consumer behaviour?",
      "Should people buy more sustainable products?",
      "Do you think advertising is manipulative?",
      "What makes a product worth spending extra money on?"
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
    usefulExpressions: [
      { expression: "set realistic goals", example: "It's important to set realistic goals and work towards them step by step." },
      { expression: "a sense of achievement", example: "Completing a difficult project gives me a real sense of achievement." },
      { expression: "learn from my mistakes", example: "I try to learn from my mistakes rather than dwell on them." },
      { expression: "push myself out of my comfort zone", example: "I believe in pushing myself out of my comfort zone to grow." },
      { expression: "a valuable learning experience", example: "Even though I failed, it was a valuable learning experience." },
      { expression: "stay motivated", example: "I find it helps to stay motivated by remembering my long-term goals." },
      { expression: "a real turning point", example: "That failure was a real turning point in my life." },
      { expression: "From my perspective,...", example: "From my perspective, success is more about personal growth than money." }
    ],
    part1Questions: [
      "What are your goals for the future?",
      "Do you think it's important to have goals?",
      "Have you achieved any goals you set for yourself?",
      "What does success mean to you?",
      "Do you think you are a successful person?",
      "How do you define failure?",
      "Have you ever failed at something important?",
      "What did you learn from that experience?",
      "Do you think it's better to take risks or play it safe?",
      "What motivates you to work hard?",
      "Do you think success is about luck or hard work?",
      "What advice would you give to someone who wants to be successful?"
    ],
    part2CueCard: {
      title: "Describe a goal you have set for yourself.",
      bulletPoints: [
        "what the goal is",
        "why you set it",
        "what you are doing to achieve it",
        "and explain how you will feel when you achieve it."
      ]
    },
    part3Questions: [
      "Why do some people give up on their goals easily?",
      "Is it better to have big ambitious goals or small achievable ones?",
      "How can people stay motivated when they face setbacks?",
      "Do you think society puts too much pressure on people to be successful?",
      "What role does failure play in success?"
    ],
    questions: [
      "What are your goals for the future?",
      "Do you think it's important to have goals?",
      "Have you achieved any goals you set for yourself?",
      "What does success mean to you?",
      "Do you think you are a successful person?",
      "How do you define failure?",
      "Have you ever failed at something important?",
      "What did you learn from that experience?",
      "Do you think it's better to take risks or play it safe?",
      "What motivates you to work hard?",
      "Do you think success is about luck or hard work?",
      "What advice would you give to someone who wants to be successful?",
      "Describe a goal you have set for yourself.",
      "Why do some people give up on their goals easily?",
      "Is it better to have big ambitious goals or small achievable ones?",
      "How can people stay motivated when they face setbacks?",
      "Do you think society puts too much pressure on people to be successful?",
      "What role does failure play in success?"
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
    usefulExpressions: [
      { expression: "groundbreaking research", example: "Groundbreaking research in medicine has saved countless lives." },
      { expression: "push the boundaries of knowledge", example: "Scientists are constantly pushing the boundaries of knowledge." },
      { expression: "a major breakthrough", example: "The discovery of vaccines was a major breakthrough in medicine." },
      { expression: "ethical implications", example: "We need to consider the ethical implications of new technologies." },
      { expression: "the pace of innovation", example: "The pace of innovation is faster than ever before." },
      { expression: "improve the quality of life", example: "Scientific advances have greatly improved the quality of life." },
      { expression: "I'd argue that...", example: "I'd argue that investment in science is essential for future progress." },
      { expression: "a fascinating field", example: "Space exploration is a fascinating field that captures the imagination." }
    ],
    part1Questions: [
      "Are you interested in science?",
      "What's the most interesting scientific discovery you know about?",
      "Do you think space exploration is important?",
      "Should governments spend more money on scientific research?",
      "Do you follow science news?",
      "What's your opinion on medical advances like vaccines?",
      "Do you think science has made life better or worse?",
      "Would you like to travel to space one day?",
      "What scientific field interests you the most?",
      "Do you think scientists get enough recognition?",
      "How has science changed the way we live?",
      "Are you interested in new inventions and innovations?"
    ],
    part2CueCard: {
      title: "Describe a scientific development that you think is important.",
      bulletPoints: [
        "what it is",
        "what it does",
        "why it was developed",
        "and explain why you think it's important."
      ]
    },
    part3Questions: [
      "Should scientists be free to research anything they want?",
      "How has science changed the way we live in the last 50 years?",
      "Do you think governments should fund scientific research?",
      "What are the biggest scientific challenges facing the world?",
      "Will science and technology solve all of humanity's problems?"
    ],
    questions: [
      "Are you interested in science?",
      "What's the most interesting scientific discovery you know about?",
      "Do you think space exploration is important?",
      "Should governments spend more money on scientific research?",
      "Do you follow science news?",
      "What's your opinion on medical advances like vaccines?",
      "Do you think science has made life better or worse?",
      "Would you like to travel to space one day?",
      "What scientific field interests you the most?",
      "Do you think scientists get enough recognition?",
      "How has science changed the way we live?",
      "Are you interested in new inventions and innovations?",
      "Describe a scientific development that you think is important.",
      "Should scientists be free to research anything they want?",
      "How has science changed the way we live in the last 50 years?",
      "Do you think governments should fund scientific research?",
      "What are the biggest scientific challenges facing the world?",
      "Will science and technology solve all of humanity's problems?"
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
    usefulExpressions: [
      { expression: "companionship", example: "Pets provide companionship and unconditional love." },
      { expression: "a sense of responsibility", example: "Looking after a pet teaches children a sense of responsibility." },
      { expression: "animal welfare", example: "I think animal welfare is an important issue." },
      { expression: "endangered species", example: "We need to do more to protect endangered species." },
      { expression: "in their natural habitat", example: "Animals are always best seen in their natural habitat." },
      { expression: "a lifelong love of animals", example: "Growing up with pets gave me a lifelong love of animals." },
      { expression: "raise awareness about...", example: "Wildlife documentaries help raise awareness about conservation." },
      { expression: "I'm inclined to believe that...", example: "I'm inclined to believe that zoos can play a role in conservation." }
    ],
    part1Questions: [
      "Do you like animals?",
      "Do you have any pets?",
      "What's your favourite animal?",
      "Do you think people should have pets?",
      "What are the benefits of having a pet?",
      "Do you think zoos are a good thing?",
      "Should animals be kept in captivity?",
      "Have you ever seen any wild animals?",
      "Do you think it's important to protect endangered species?",
      "What's your opinion on animal testing?",
      "Would you like to work with animals?",
      "What's the most interesting animal you've ever seen?"
    ],
    part2CueCard: {
      title: "Describe a pet you have or would like to have.",
      bulletPoints: [
        "what kind of animal it is/would be",
        "when you got it/would get it",
        "what it looks like",
        "and explain why you like it."
      ]
    },
    part3Questions: [
      "Why do people keep pets?",
      "Should animals be used for scientific research?",
      "Is it better to see animals in zoos or in the wild?",
      "What can we do to protect endangered animals?",
      "Do you think keeping exotic pets should be banned?"
    ],
    questions: [
      "Do you like animals?",
      "Do you have any pets?",
      "What's your favourite animal?",
      "Do you think people should have pets?",
      "What are the benefits of having a pet?",
      "Do you think zoos are a good thing?",
      "Should animals be kept in captivity?",
      "Have you ever seen any wild animals?",
      "Do you think it's important to protect endangered species?",
      "What's your opinion on animal testing?",
      "Would you like to work with animals?",
      "What's the most interesting animal you've ever seen?",
      "Describe a pet you have or would like to have.",
      "Why do people keep pets?",
      "Should animals be used for scientific research?",
      "Is it better to see animals in zoos or in the wild?",
      "What can we do to protect endangered animals?",
      "Do you think keeping exotic pets should be banned?"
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
    usefulExpressions: [
      { expression: "financial literacy", example: "Financial literacy is an essential skill that should be taught in schools." },
      { expression: "make ends meet", example: "Some people struggle to make ends meet, especially in big cities." },
      { expression: "save for a rainy day", example: "I try to save for a rainy day, just in case something unexpected happens." },
      { expression: "a wise investment", example: "Buying a property can be a wise investment for the future." },
      { expression: "manage my finances", example: "I use an app to help me manage my finances more effectively." },
      { expression: "financial security", example: "Having some savings gives me a sense of financial security." },
      { expression: "live beyond your means", example: "It's easy to live beyond your means, especially with credit cards." },
      { expression: "To be perfectly honest,...", example: "To be perfectly honest, I'm not very good at budgeting." }
    ],
    part1Questions: [
      "Do you think money is important?",
      "Are you good at saving money?",
      "What do you usually spend your money on?",
      "Do you have a budget?",
      "Is it important for young people to learn about money?",
      "Do you prefer to save or spend?",
      "Have you ever invested money?",
      "Do you think people spend too much money on things they don't need?",
      "What's the best way to save money?",
      "Do you think money makes people happy?",
      "Would you like to be rich?",
      "Do you think it's important to be financially independent?"
    ],
    part2CueCard: {
      title: "Describe something you would like to save money to buy.",
      bulletPoints: [
        "what you would like to buy",
        "how much it would cost",
        "how you plan to save for it",
        "and explain why you want to buy it."
      ]
    },
    part3Questions: [
      "Why do some people find it hard to save money?",
      "Should schools teach children about money management?",
      "Do you think people are more materialistic than in the past?",
      "How does advertising encourage people to spend money?",
      "Is it better to spend money on experiences or material things?"
    ],
    questions: [
      "Do you think money is important?",
      "Are you good at saving money?",
      "What do you usually spend your money on?",
      "Do you have a budget?",
      "Is it important for young people to learn about money?",
      "Do you prefer to save or spend?",
      "Have you ever invested money?",
      "Do you think people spend too much money on things they don't need?",
      "What's the best way to save money?",
      "Do you think money makes people happy?",
      "Would you like to be rich?",
      "Do you think it's important to be financially independent?",
      "Describe something you would like to save money to buy.",
      "Why do some people find it hard to save money?",
      "Should schools teach children about money management?",
      "Do you think people are more materialistic than in the past?",
      "How does advertising encourage people to spend money?",
      "Is it better to spend money on experiences or material things?"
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
    usefulExpressions: [
      { expression: "a global challenge", example: "Climate change is a global challenge that requires international cooperation." },
      { expression: "bridge the gap between...", example: "We need to bridge the gap between rich and poor countries." },
      { expression: "raise awareness", example: "Campaigns help raise awareness about important global issues." },
      { expression: "interconnected world", example: "We live in an interconnected world where events in one place affect others." },
      { expression: "tackle the root causes", example: "We need to tackle the root causes of poverty, not just the symptoms." },
      { expression: "a shared responsibility", example: "Protecting the environment is a shared responsibility." },
      { expression: "It strikes me that...", example: "It strikes me that globalisation has brought both opportunities and challenges." },
      { expression: "a pressing concern", example: "Migration is a pressing concern for many countries." }
    ],
    part1Questions: [
      "Do you follow international news?",
      "What global issue concerns you the most?",
      "Do you think globalisation has been positive or negative?",
      "How has globalisation affected your country?",
      "Do you think poverty is a serious problem in the world?",
      "What can individuals do to help reduce poverty?",
      "Do you think migration is a positive thing?",
      "Should countries accept more refugees?",
      "What's your opinion on international aid?",
      "Do you think the world is becoming more connected?",
      "What's the biggest challenge facing the world today?",
      "Do you think young people are more aware of global issues?"
    ],
    part2CueCard: {
      title: "Describe a global issue that you think is important.",
      bulletPoints: [
        "what the issue is",
        "what causes it",
        "what effects it has",
        "and explain why you think it's so important."
      ]
    },
    part3Questions: [
      "Why do some countries remain poor while others become wealthy?",
      "Is globalisation more beneficial for rich or poor countries?",
      "Should rich countries do more to help poor countries?",
      "What are the positive and negative effects of migration?",
      "How can individuals make a difference to global issues?"
    ],
    questions: [
      "Do you follow international news?",
      "What global issue concerns you the most?",
      "Do you think globalisation has been positive or negative?",
      "How has globalisation affected your country?",
      "Do you think poverty is a serious problem in the world?",
      "What can individuals do to help reduce poverty?",
      "Do you think migration is a positive thing?",
      "Should countries accept more refugees?",
      "What's your opinion on international aid?",
      "Do you think the world is becoming more connected?",
      "What's the biggest challenge facing the world today?",
      "Do you think young people are more aware of global issues?",
      "Describe a global issue that you think is important.",
      "Why do some countries remain poor while others become wealthy?",
      "Is globalisation more beneficial for rich or poor countries?",
      "Should rich countries do more to help poor countries?",
      "What are the positive and negative effects of migration?",
      "How can individuals make a difference to global issues?"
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
    usefulExpressions: [
      { expression: "bring people together", example: "Celebrations bring people together and strengthen relationships." },
      { expression: "a special occasion", example: "Birthdays are always a special occasion in our family." },
      { expression: "create lasting memories", example: "Celebrations help create lasting memories with loved ones." },
      { expression: "a time to reflect", example: "National holidays are a time to reflect on our history and culture." },
      { expression: "a big deal", example: "In my country, weddings are a really big deal with lots of traditions." },
      { expression: "cherish the moment", example: "I try to cherish the moment and enjoy spending time with family." },
      { expression: "a particular highlight", example: "The food is always a particular highlight of any celebration." },
      { expression: "What stands out most about...", example: "What stands out most about my birthday celebrations is spending time with family." }
    ],
    part1Questions: [
      "What's your favourite celebration?",
      "How do you usually celebrate your birthday?",
      "Do you prefer big celebrations or small, quiet ones?",
      "What's the most important celebration in your country?",
      "How do people celebrate national holidays in your country?",
      "Have you ever been to a wedding?",
      "What happens at a typical wedding in your country?",
      "Do you think celebrations are important?",
      "What's the best celebration you've ever been to?",
      "Do you prefer giving or receiving gifts?",
      "How do you celebrate New Year?",
      "Do you think people spend too much money on celebrations?"
    ],
    part2CueCard: {
      title: "Describe a celebration you remember well.",
      bulletPoints: [
        "what the celebration was for",
        "when and where it happened",
        "who was there",
        "and explain why you remember it so well."
      ]
    },
    part3Questions: [
      "Why do people celebrate special occasions?",
      "Have celebrations changed in recent years?",
      "Do you think people celebrate too much?",
      "What's the most important celebration in your culture?",
      "Should national celebrations be more inclusive of different cultures?"
    ],
    questions: [
      "What's your favourite celebration?",
      "How do you usually celebrate your birthday?",
      "Do you prefer big celebrations or small, quiet ones?",
      "What's the most important celebration in your country?",
      "How do people celebrate national holidays in your country?",
      "Have you ever been to a wedding?",
      "What happens at a typical wedding in your country?",
      "Do you think celebrations are important?",
      "What's the best celebration you've ever been to?",
      "Do you prefer giving or receiving gifts?",
      "How do you celebrate New Year?",
      "Do you think people spend too much money on celebrations?",
      "Describe a celebration you remember well.",
      "Why do people celebrate special occasions?",
      "Have celebrations changed in recent years?",
      "Do you think people celebrate too much?",
      "What's the most important celebration in your culture?",
      "Should national celebrations be more inclusive of different cultures?"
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
    usefulExpressions: [
      { expression: "stay in touch", example: "I try to stay in touch with my friends even if we live far apart." },
      { expression: "effective communication", example: "Effective communication is essential in both personal and professional life." },
      { expression: "non-verbal cues", example: "Face-to-face communication allows you to read non-verbal cues like body language." },
      { expression: "a quick message", example: "I usually just send a quick message rather than calling." },
      { expression: "maintain relationships", example: "Good communication helps maintain relationships over time." },
      { expression: "express myself clearly", example: "I find it easier to express myself clearly in writing." },
      { expression: "the rise of social media", example: "The rise of social media has changed the way we interact with each other." },
      { expression: "I'd argue that...", example: "I'd argue that face-to-face communication is still the most meaningful." }
    ],
    part1Questions: [
      "How do you usually communicate with people?",
      "Do you prefer talking on the phone or messaging?",
      "How often do you make phone calls?",
      "Do you think face-to-face communication is important?",
      "Has technology changed the way you communicate?",
      "Do you think people communicate differently now than in the past?",
      "What's your favourite way to stay in touch with friends?",
      "Do you find it easy to start conversations with strangers?",
      "Are you good at expressing yourself?",
      "Do you think people rely too much on messaging?",
      "What's the most important skill in communication?",
      "Do you prefer communicating in person or online?"
    ],
    part2CueCard: {
      title: "Describe a time when you had to communicate something important.",
      bulletPoints: [
        "what you had to communicate",
        "who you communicated with",
        "how you communicated it",
        "and explain why it was important."
      ]
    },
    part3Questions: [
      "Why is face-to-face communication still important in the digital age?",
      "Has technology made communication better or worse?",
      "Do you think people are losing the ability to have deep conversations?",
      "How will communication change in the future?",
      "What's the most effective way to communicate with someone who disagrees with you?"
    ],
    questions: [
      "How do you usually communicate with people?",
      "Do you prefer talking on the phone or messaging?",
      "How often do you make phone calls?",
      "Do you think face-to-face communication is important?",
      "Has technology changed the way you communicate?",
      "Do you think people communicate differently now than in the past?",
      "What's your favourite way to stay in touch with friends?",
      "Do you find it easy to start conversations with strangers?",
      "Are you good at expressing yourself?",
      "Do you think people rely too much on messaging?",
      "What's the most important skill in communication?",
      "Do you prefer communicating in person or online?",
      "Describe a time when you had to communicate something important.",
      "Why is face-to-face communication still important in the digital age?",
      "Has technology made communication better or worse?",
      "Do you think people are losing the ability to have deep conversations?",
      "How will communication change in the future?",
      "What's the most effective way to communicate with someone who disagrees with you?"
    ]
  }
];
