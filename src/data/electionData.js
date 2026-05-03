export const timelineData = [
  {
    id: 1,
    title: "Delimitation of Constituencies",
    description: "The boundaries of electoral constituencies are drawn or redrawn to ensure equal representation based on population.",
    icon: "Map",
  },
  {
    id: 2,
    title: "Preparation of Electoral Rolls",
    description: "The Election Commission registers eligible voters (18+ years) and updates the voter list, issuing Voter ID cards (EPIC).",
    icon: "Users",
  },
  {
    id: 3,
    title: "Announcement & Notification",
    description: "The Election Commission announces the election schedule. Model Code of Conduct comes into force immediately.",
    icon: "Megaphone",
  },
  {
    id: 4,
    title: "Filing of Nominations",
    description: "Candidates submit their nomination papers along with an affidavit detailing their assets, liabilities, and criminal records.",
    icon: "FileText",
  },
  {
    id: 5,
    title: "Scrutiny & Withdrawal",
    description: "Returning Officers verify the nominations. Valid candidates have a few days to withdraw their names if they wish.",
    icon: "CheckSquare",
  },
  {
    id: 6,
    title: "Campaigning",
    description: "Candidates and parties campaign. It stops 48 hours before the end of polling (Silence Period).",
    icon: "MessageSquare",
  },
  {
    id: 7,
    title: "Polling Day",
    description: "Voters cast their votes using Electronic Voting Machines (EVMs) accompanied by Voter Verifiable Paper Audit Trails (VVPATs).",
    icon: "Vote",
  },
  {
    id: 8,
    title: "Counting & Results",
    description: "Votes are counted under strict supervision, and the Returning Officer declares the winner for each constituency.",
    icon: "BarChart3",
  }
];

export const flashcardData = [
  {
    id: 1,
    term: "ECI",
    definition: "Election Commission of India: An autonomous constitutional authority responsible for administering election processes in India.",
    category: "Institution"
  },
  {
    id: 2,
    term: "EVM",
    definition: "Electronic Voting Machine: A simple, secure machine used for casting votes electronically instead of paper ballots.",
    category: "Technology"
  },
  {
    id: 3,
    term: "VVPAT",
    definition: "Voter Verifiable Paper Audit Trail: A system that provides instant feedback to voters using a paper slip to verify their vote was cast correctly.",
    category: "Technology"
  },
  {
    id: 4,
    term: "NOTA",
    definition: "None Of The Above: An option allowing a voter to officially reject all the candidates contesting in an election.",
    category: "Process"
  },
  {
    id: 5,
    term: "Model Code of Conduct (MCC)",
    definition: "A set of guidelines issued by the ECI for conduct of political parties and candidates during elections, mainly with respect to speeches, polling day, etc.",
    category: "Rules"
  },
  {
    id: 6,
    term: "EPIC",
    definition: "Electors Photo Identity Card: Commonly known as the Voter ID card, issued by the ECI to eligible voters.",
    category: "Identification"
  },
  {
    id: 7,
    term: "Returning Officer (RO)",
    definition: "An officer designated by the ECI, responsible for overseeing the election in a constituency and declaring the result.",
    category: "Personnel"
  },
  {
    id: 8,
    term: "Silence Period",
    definition: "The 48-hour period before the conclusion of polls where all public campaigning must stop to allow voters a peaceful time to decide.",
    category: "Rules"
  }
];

export const quizData = [
  {
    id: 1,
    question: "What is the minimum voting age in India?",
    options: ["16 years", "18 years", "21 years", "25 years"],
    correctAnswer: 1,
    explanation: "The 61st Amendment Act (1988) lowered the voting age from 21 to 18 years."
  },
  {
    id: 2,
    question: "Which device allows voters to verify their vote visually on a paper slip?",
    options: ["EVM", "NOTA", "VVPAT", "EPIC"],
    correctAnswer: 2,
    explanation: "VVPAT (Voter Verifiable Paper Audit Trail) prints a slip showing the candidate chosen, which is visible for 7 seconds."
  },
  {
    id: 3,
    question: "When does the Model Code of Conduct come into effect?",
    options: ["When nominations start", "Immediately after the election schedule is announced", "One week before polling", "On the day of polling"],
    correctAnswer: 1,
    explanation: "The MCC comes into force the moment the Election Commission announces the election dates."
  },
  {
    id: 4,
    question: "Who conducts the elections to the Lok Sabha and State Legislative Assemblies in India?",
    options: ["State Election Commission", "President of India", "Parliament", "Election Commission of India (ECI)"],
    correctAnswer: 3,
    explanation: "The ECI is an autonomous constitutional body that conducts national and state elections. State Election Commissions conduct local body elections (Panchayats/Municipalities)."
  },
  {
    id: 5,
    question: "What does NOTA stand for?",
    options: ["None Of The Above", "No Other Tally Available", "National Organization of Tribal Affairs", "New Output Testing Agency"],
    correctAnswer: 0,
    explanation: "NOTA allows voters to indicate that they do not wish to vote for any of the candidates."
  }
];

export const chatScript = [
  { sender: "bot", text: "Hello! I am your Election Guide. I can walk you through the entire Indian election process. Shall we begin?" },
  { sender: "user", text: "Yes, please! Where does it all start?" },
  { sender: "bot", text: "It all starts with Delimitation. The Election Commission of India (ECI) ensures that constituencies are drawn so each has roughly the same population." },
  { sender: "user", text: "That makes sense. What happens next?" },
  { sender: "bot", text: "Next is the Preparation of Electoral Rolls. The ECI registers eligible voters (18+ years) and issues Voter ID cards, officially known as EPIC." },
  { sender: "user", text: "Got it. When do we know the election dates?" },
  { sender: "bot", text: "The ECI announces the schedule. The moment this happens, the Model Code of Conduct (MCC) comes into force to ensure fair play." },
  { sender: "user", text: "And then candidates apply?" },
  { sender: "bot", text: "Exactly! Candidates file their Nomination papers. They must submit an affidavit detailing their assets, liabilities, and any criminal records." },
  { sender: "user", text: "Do they just start campaigning after that?" },
  { sender: "bot", text: "Almost. First, Returning Officers scrutinize the nominations. Candidates also get a window to withdraw their names. Once finalized, the massive Campaigning phase begins!" },
  { sender: "user", text: "Can they campaign until the very end?" },
  { sender: "bot", text: "No. Campaigning must stop 48 hours before polling ends. This is called the 'Silence Period', giving voters time to think peacefully." },
  { sender: "user", text: "Then comes voting day!" },
  { sender: "bot", text: "Yes! Polling Day. Voters use Electronic Voting Machines (EVMs) and verify their vote via the VVPAT paper slip. Finally, votes are counted under strict security, and results are declared!" }
];
