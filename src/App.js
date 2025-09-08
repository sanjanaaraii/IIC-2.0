import React, { useState, useEffect } from 'react';
import './styles.css';


const mockQuizzes = [
  { id: 1, question: "What percentage of the Earth's water is freshwater?", options: ["3%", "10%", "25%", "50%"], answer: "3%", points: 10 },
  { id: 2, question: "Which of these is a major cause of deforestation?", options: ["Urban parks", "Sustainable logging", "Cattle ranching", "National preserves"], answer: "Cattle ranching", points: 10 },
  { id: 3, question: "What is the primary function of the ozone layer?", options: ["Generate heat", "Absorb UV radiation", "Create clouds", "Regulate temperature"], answer: "Absorb UV radiation", points: 10 },
  { id: 4, question: "Which country is the largest emitter of CO₂?", options: ["USA", "India", "China", "Russia"], answer: "China", points: 15 },
  { id: 5, question: "What does 'biodegradable' mean?", options: ["Can be recycled", "Breaks down naturally", "Is man-made", "Resists water"], answer: "Breaks down naturally", points: 10 },
  { id: 6, question: "Which renewable resource provides the most energy worldwide?", options: ["Solar", "Wind", "Geothermal", "Hydropower"], answer: "Hydropower", points: 15 },
  { id: 7, question: "What is 'carbon offsetting'?", options: ["Reducing carbon emissions", "Compensating for emissions", "Storing carbon underground", "Trading carbon credits"], answer: "Compensating for emissions", points: 20 },
  { id: 8, question: "The 'Great Pacific Garbage Patch' is primarily composed of what?", options: ["Glass", "Metal", "Plastic", "Organic waste"], answer: "Plastic", points: 10 },
];
const mockChallenges = [
  { id: 1, title: "Week of Waste Sorting", description: "Correctly sort your waste for 7 days straight.", points: 50, icon: "recycle" },
  { id: 2, title: "Plant a Sapling", description: "Plant a tree in your community or backyard.", points: 100, icon: "tree" },
  { id: 3, title: "Reusable Bottle Hero", description: "Use a reusable water bottle instead of single-use plastic.", points: 30, icon: "bottle" },
  { id: 4, title: "Eco-Commute", description: "Bike, walk, or use public transport instead of a car.", points: 40, icon: "bike" },
];
const mockSchools = [
    { id: 1, name: "Greenwood High", score: 12540 },
    { id: 2, name: "Oak Valley Academy", score: 11890 },
    { id: 3, name: "Pine Ridge College", score: 10500 },
    { id: 4, name: "Willow Creek Institute", score: 9800 },
];
const mockLeaderboard = [
  { name: "Alex R.", score: 2450, schoolId: 1, avatar: 'AR' },
  { name: "Priya K.", score: 2310, schoolId: 2, avatar: 'PK' },
  { name: "Leo G.", score: 2100, schoolId: 1, avatar: 'LG' },
  { name: "Samira B.", score: 1980, schoolId: 3, avatar: 'SB' },
  { name: "CurrentUser", score: 0, schoolId: 1, avatar: 'ME' }, 
];


const mockFeedPosts = [
  {
      id: 1,
      authorName: "Priya K.",
      authorAvatar: "PK",
      schoolName: "Oak Valley Academy",
      timestamp: "2 hours ago",
      content: "Just finished organizing a clean-up drive at the local park. We collected over 20 bags of trash! Feeling proud of the team.",
      likes: 42,
      commentsCount: 8,
  },
  {
      id: 2,
      authorName: "Leo G.",
      authorAvatar: "LG",
      schoolName: "Greenwood High",
      timestamp: "Yesterday",
      content: "My family and I planted three new saplings in our backyard today. It's a small step, but it feels great to contribute.",
      likes: 78,
      commentsCount: 12,
  },
];


 
const ICONS = {

  fiftyFifty: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5"/><path d="M12 19V5"/></svg>,
  freeze: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v4"/><path d="m16.2 7.8 2.8-2.8"/><path d="M18 12h4"/><path d="m16.2 16.2 2.8 2.8"/><path d="M12 18v4"/><path d="m7.8 16.2-2.8 2.8"/><path d="M6 12H2"/><path d="m7.8 7.8-2.8-2.8"/><circle cx="12" cy="12" r="4"/></svg>,
  skip: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/></svg>,
  users: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>,
  comment: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>,
  heart: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>,

    leaf: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 4 13H2a10 10 0 0 0 10 10zM2 13a10 10 0 0 1 10-10 2 2 0 0 1 2 2 10 10 0 0 0-12 8z"></path></svg>,
    quiz: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>,
    leaderboard: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></svg>,
    recycle: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1 .004-1.783L4 15"/><path d="m10 17 3-2.5"/><path d="M7 15H4.815a1.83 1.83 0 0 0-1.57.881 1.785 1.785 0 0 0 .004 1.783L4 19"/><path d="m10 17-3-2.5"/><path d="M14 15V5a2 2 0 0 0-2-2h- verduras"/><path d="M14 9h4.185a1.83 1.83 0 0 1 1.57.881 1.785 1.785 0 0 1-.004 1.783L19 13"/><path d="m14 11 3 2.5"/><path d="M14 13h4.185a1.83 1.83 0 0 0 1.57-.881 1.785 1.785 0 0 0-.004-1.783L19 9"/><path d="m14 11-3 2.5"/><path d="M18 17H5"/></svg>,
    tree: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22V8"/><path d="m5 11 7-7 7 7"/><path d="M12 22H7.8c-1.1 0-2.1-.4-2.8-1.2-.8-.8-1.2-1.8-1.2-2.8V11"/><path d="M12 22h4.2c1.1 0 2.1-.4 2.8-1.2.8-.8 1.2-1.8 1.2-2.8V11"/></svg>,
    bottle: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2h8v2H8z"/><path d="M9 4v1H7.5A2.5 2.5 0 0 0 5 7.5V19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7.5a2.5 2.5 0 0 0-2.5-2.5H15V4H9z"/><path d="M9 12h6"/></svg>,
    bike: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6.5h3l-4 4.5h-4L12 6h-1.5"/></svg>,
    star: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
    trophy: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V22h4v-7.34"/><path d="M12 14.66L17.5 9H6.5L12 14.66z"/><path d="M12 2v2"/></svg>,
    impact: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.7 7.7a2.5 2.5 0 1 1-5 0"/><path d="M12 22s-4-2-4-8 4-8 4-8 4 2 4 8-4 8-4 8z"/><path d="m14 14-4-4"/></svg>,
    calendar: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>,
    certificate: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15.5 22.5a2.5 2.5 0 0 0 2.5-2.5V21a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v-1.5a2.5 2.5 0 0 0 2.5 2.5z"/><path d="M12 15l-3-3 3-3 3 3-3 3z"/><path d="M8.5 22.5h7"/><path d="M12 2v4l3 3h-6l3-3V2z"/></svg>,
    user: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>,
    lock: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>,
};

const initialCertificates = [
  { id: 1, title: "Recycling Ranger", description: "Awarded for completing a recycling challenge.", awarded: true, date: "2025-08-15" },
  { id: 2, title: "Tree Planter", description: "Awarded for planting your first tree.", awarded: false, unlocksAt: 1, type: "challenge" },
  { id: 3, title: "Quiz Novice", description: "Awarded for scoring 100 points in quizzes.", awarded: false, unlocksAt: 100, type: "score" },
  { id: 4, title: "Quiz Master", description: "Awarded for scoring 1000 points in quizzes.", awarded: false, unlocksAt: 1000, type: "score" },
  { id: 5, title: "Eco-Commuter", description: "Log 20 eco-friendly commutes.", awarded: false, unlocksAt: 20, type: "commute" },
];



export default function App() {
  const [page, setPage] = useState('dashboard');
  const [user, setUser] = useState({
    name: "EcoWarrior",
    score: 125,
    schoolId: 1,
    completedChallenges: [1], 
    completedQuizzes: [1, 2],
  });
  
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isProfileSetup, setIsProfileSetup] = useState(false);
  
  // --- NEW: State for certificates and notifications ---
  const [certificates, setCertificates] = useState(initialCertificates);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [notification, setNotification] = useState('');

// --- PASTE INSIDE App() COMPONENT ---
const [feedPosts, setFeedPosts] = useState(mockFeedPosts);

const handleNewPost = (postContent) => {
    if (!postContent.trim()) return; // Prevents empty posts

    const newPost = {
        id: Date.now(), // Creates a unique ID
        authorName: user.name,
        authorAvatar: user.name.substring(0, 2).toUpperCase(),
        schoolName: mockSchools.find(s => s.id === user.schoolId)?.name || 'Unknown School',
        timestamp: "Just now",
        content: postContent,
        likes: 0,
        commentsCount: 0,
    };

    // Adds the new post to the top of the feed
    setFeedPosts(prevPosts => [newPost, ...prevPosts]);
};

  useEffect(() => {
    let awarded = false;
    const updatedCerts = certificates.map(cert => {
      if (!cert.awarded) {
        let conditionMet = false;
        if (cert.type === 'score' && user.score >= cert.unlocksAt) {
            conditionMet = true;
        }
   
        if (conditionMet) {
          awarded = true;
          return { ...cert, awarded: true, date: new Date().toISOString().split('T')[0] };
        }
      }
      return cert;
    });

    if (awarded) {
        setCertificates(updatedCerts);
        setNotification('New Certificate Unlocked!');
        setTimeout(() => setNotification(''), 4000); 
    }
  }, [user.score]); 


  const handleQuizComplete = (sessionScore) => {
    setUser(prev => ({
      ...prev,
      score: prev.score + sessionScore,
    }));
    setPage('dashboard');
  };

  const handleProfileSetup = (name, schoolId) => {
    setUser(prev => ({ ...prev, name, schoolId }));
    setIsProfileSetup(true);
  };

  const renderPage = () => {
    switch (page) {
      case 'quiz': return <QuizPage onComplete={handleQuizComplete} />;
      case 'events': return <EventsPage />;
      case 'leaderboard': return <LeaderboardPage currentUser={user} />;
      case 'impact': return <ImpactPage user={user} setPage={setPage} certificates={certificates} />;
      case 'certificates': return <CertificatesPage certificates={certificates} onSelectCertificate={setSelectedCertificate} />; // --- UPDATED ---
      case 'community': return <CommunityFeedPage posts={feedPosts} onNewPost={handleNewPost} currentUser={user} />;
      case 'profile': return <ProfilePage user={user} onUpdate={handleProfileSetup} />;
      case 'dashboard': default: return <Dashboard user={user} setPage={setPage} />;
    }
  };

  return (
    <div className="app-container">
      <div className="main-layout">
        <Sidebar user={user} activePage={page} setPage={setPage} isOpen={isSidebarOpen} setOpen={setSidebarOpen}/>
        <div className="main-content-wrapper">
          <main className="main-content">
              <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="sidebar-toggle-button">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
              </button>
            {renderPage()}
          </main>
        </div>
      </div>
      {!isProfileSetup && <ProfileSetupModal onSetupComplete={handleProfileSetup} />}
      {}
      {selectedCertificate && <CertificateDetailModal certificate={selectedCertificate} user={user} onClose={() => setSelectedCertificate(null)} />}
      {notification && <Notification message={notification} />}

      <AnimatedTree />
    </div>
  );
}

function Sidebar({ activePage, setPage, isOpen, setOpen, user }) {
    const navItems = [
        { id: 'dashboard', label: 'Home', icon: ICONS.leaf },
        { id: 'quiz', label: 'Quizzes', icon: ICONS.quiz },
        { id: 'community', label: 'Community', icon: ICONS.users },
        { id: 'events', label: 'Events', icon: ICONS.trophy },
        { id: 'leaderboard', label: 'Rankings', icon: ICONS.leaderboard },
        { id: 'impact', label: 'My Impact', icon: ICONS.impact },
        { id: 'certificates', label: 'Certificates', icon: ICONS.certificate },
        { id: 'profile', label: 'Profile', icon: ICONS.user },
    ];
    
    
    return (
        <aside className={`sidebar ${isOpen ? 'is-open' : ''}`}>
            <div className="sidebar-content">
                <h1 className="sidebar-title">EcoQuest</h1>
                <nav className="sidebar-nav">
                    {navItems.map(item => (
                        <button 
                            key={item.id} 
                            onClick={() => { setPage(item.id); setOpen(false); }}
                            className={`nav-button ${activePage === item.id ? 'active' : ''}`}
                        >
                            {item.icon}
                            <span>{item.label}</span>
                        </button>
                    ))}
                </nav>
                 <div className="sidebar-footer">
                     <div className="user-profile-card">
                         <h4 className="user-name">{user.name}</h4>
                         <p className="user-school">{mockSchools.find(s => s.id === user.schoolId)?.name || 'Your School'}</p>
                     </div>
                 </div>
            </div>
        </aside>
    );
}
function CountdownTimer({ targetDate }) {
    const calculateTimeLeft = () => {
        const difference = +new Date(targetDate) - +new Date();
        let timeLeft = {};
        if (difference > 0) {
            timeLeft = {
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / 1000 / 60) % 60),
                seconds: Math.floor((difference / 1000) % 60),
            };
        }
        return timeLeft;
    };
    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
    useEffect(() => {
        const timer = setTimeout(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);
        return () => clearTimeout(timer);
    });
    return (
        <div className="countdown-timer">
            {timeLeft.days > 0 && <div><span className="time-value">{timeLeft.days}</span><span className="time-label">d</span></div>}
            {timeLeft.hours >= 0 && <div><span className="time-value">{timeLeft.hours}</span><span className="time-label">h</span></div>}
            {timeLeft.minutes >= 0 && <div><span className="time-value">{timeLeft.minutes}</span><span className="time-label">m</span></div>}
            {timeLeft.seconds >= 0 && <div><span className="time-value">{timeLeft.seconds}</span><span className="time-label">s</span></div>}
        </div>
    );
}
function Dashboard({ user, setPage }) {
    const userSchool = mockSchools.find(s => s.id === user.schoolId)?.name || 'Your School';
    return (
        <div className="dashboard">
            <header>
                <h1 className="page-title">Welcome back, {user.name}!</h1>
                <p className="page-subtitle">Ready to make a difference?</p>
            </header>
            <div className="promo-card">
                <div>
                    <h2 className="promo-card-title">Online Eco Olympiad</h2>
                    <p className="promo-card-subtitle">The ultimate test of knowledge is here!</p>
                </div>
                <div style={{textAlign: 'right'}}>
                    <p className="promo-card-timer-label">Starts in:</p>
                    <CountdownTimer targetDate={new Date(new Date().getFullYear(), new Date().getMonth() + 1, 1)} />
                </div>
            </div>
            <div className="dashboard-grid">
                <div className="card">
                    <h3 className="card-title">Daily Quiz</h3>
                    <p className="card-description">Test your knowledge and earn points every day.</p>
                    <button onClick={() => setPage('quiz')} className="btn btn-yellow">
                        Take Quiz
                    </button>
                </div>
                <div className="card">
                    <h3 className="card-title">Your Impact</h3>
                    <p className="card-description">See the positive change you're driving.</p>
                    <button onClick={() => setPage('impact')} className="btn btn-blue">
                        See Your Impact
                    </button>
                </div>
            </div>
             <div>
                <h3 className="card-title">School Ranking</h3>
                <div className="card">
                     <div className="school-rank-card-content">
                         <div className="rank-badge">#3</div>
                         <div>
                             <p style={{fontWeight: 600}}>{userSchool}</p>
                             <p style={{fontSize: '0.875rem', color: '#6b7280'}}>is making great progress!</p>
                         </div>
                         <button onClick={() => setPage('leaderboard')} className="btn btn-secondary">
                            View All
                         </button>
                     </div>
                </div>
            </div>
        </div>
    );
}
function EventsPage() {
    const events = [
        { title: 'Inter-School Quiz Battles', description: 'Go head-to-head with rival schools in live quiz events.', color: 'blue', date: '2025-10-15T20:00:00' },
        { title: 'Monthly Eco Challenge Leagues', description: 'Compete all month long in themed challenges to top the league.', color: 'green', date: '2025-10-01T00:00:00' },
        { title: 'Online Eco Olympiad', description: 'The biggest annual event. Compete for glory and amazing prizes.', color: 'yellow', date: '2025-11-01T00:00:00' },
        { title: 'Weekend Eco Blitz', description: 'Fast-paced quizzes and challenges every weekend. Earn bonus points!', color: 'purple', date: '2025-09-12T18:00:00' },
    ];
    return (
        <div>
            <h1 className="page-title" style={{marginBottom: '1.5rem'}}>Competitions & Events</h1>
            <div className="events-list">
                {events.map(event => (
                    <div key={event.title} className={`event-card event-border-${event.color}`}>
                        <div className="event-card-layout">
                            <div>
                                <h2 className="card-title" style={{marginBottom: '0.25rem'}}>{event.title}</h2>
                                <p className="card-description">{event.description}</p>
                            </div>
                            <div className="event-timer-box">
                                <p className="event-timer-box-label">Starts In:</p>
                                <CountdownTimer targetDate={event.date} />
                            </div>
                        </div>
                        <button className="btn-dark">Learn More</button>
                    </div>
                ))}
            </div>
        </div>
    );
}
function QuizPage({ onComplete }) {
  const [activeQuizMode, setActiveQuizMode] = useState(null);
  const quizModes = {
    bullet: { name: 'Bullet', time: 60, description: '1 minute, non-stop questions.' },
    blitz: { name: 'Blitz', time: 300, description: '5 minutes, can you beat the clock?' },
    rapid: { name: 'Rapid', time: 600, description: '10 minutes, a true test of knowledge.' },
  };
  if (activeQuizMode) {
    return <TimedQuizSession 
      mode={quizModes[activeQuizMode]} 
      onSessionComplete={(score) => {
        onComplete(score);
        setActiveQuizMode(null);
      }} 
    />;
  }
  return (
    <div>
      <h1 className="page-title" style={{marginBottom: '1.5rem'}}>Choose Your Quiz</h1>
      <div className="quiz-modes-grid">
        {Object.entries(quizModes).map(([key, mode]) => (
          <div key={key} className="quiz-mode-card">
            <h2 className="quiz-mode-title">{mode.name}</h2>
            <p className="card-description">{mode.description}</p>
            <button 
              onClick={() => setActiveQuizMode(key)}
              className="btn btn-green"
            >
              Start
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}


function TimedQuizSession({ mode, onSessionComplete }) {
  const [timeLeft, setTimeLeft] = useState(mode.time);
  const [score, setScore] = useState(0);
  const [quiz, setQuiz] = useState(mockQuizzes[Math.floor(Math.random() * mockQuizzes.length)]);
  const [feedback, setFeedback] = useState('');
  const [isSessionOver, setIsSessionOver] = useState(false);

 
  const [comboCount, setComboCount] = useState(0);
  const [powerUps, setPowerUps] = useState({ fiftyFifty: 1, freezeTime: 1, skip: 1 }); // Start with 1 of each
  const [displayedOptions, setDisplayedOptions] = useState([]);
  const [isTimerFrozen, setIsTimerFrozen] = useState(false);


  useEffect(() => {
    if (quiz) {
      setDisplayedOptions(quiz.options);
    }
  }, [quiz]);

  
  useEffect(() => {
    if (isTimerFrozen) return; 
    if (timeLeft <= 0) {
      setIsSessionOver(true);
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, isTimerFrozen]); 

  const getNextQuestion = () => {
    setQuiz(mockQuizzes[Math.floor(Math.random() * mockQuizzes.length)]);
    setFeedback('');
  };

  const handleAnswer = (option) => {
    if (feedback) return;

    if (option === quiz.answer) {
      setFeedback('correct');
      setScore(prev => prev + quiz.points);
      const newCombo = comboCount + 1;
      setComboCount(newCombo);

      if (newCombo > 0 && newCombo % 3 === 0) {
        const powerUpKeys = ['fiftyFifty', 'freezeTime', 'skip'];
        const randomPowerUp = powerUpKeys[Math.floor(Math.random() * powerUpKeys.length)];
        setPowerUps(prev => ({ ...prev, [randomPowerUp]: prev[randomPowerUp] + 1 }));
      }
    } else {
      setFeedback('incorrect');
      setComboCount(0); 
    }
    setTimeout(() => {
      getNextQuestion();
    }, 1200);
  };
  
  const useFiftyFifty = () => {
    if (powerUps.fiftyFifty < 1 || displayedOptions.length <= 2) return;
    const incorrectOptions = quiz.options.filter(opt => opt !== quiz.answer);
    const randomIncorrect = incorrectOptions[Math.floor(Math.random() * incorrectOptions.length)];
    const newOptions = [quiz.answer, randomIncorrect].sort(() => Math.random() - 0.5); // Shuffle them
    setDisplayedOptions(newOptions);
    setPowerUps(prev => ({ ...prev, fiftyFifty: prev.fiftyFifty - 1 }));
  };

  const useFreezeTime = () => {
    if (powerUps.freezeTime < 1) return;
    setIsTimerFrozen(true);
    setTimeout(() => setIsTimerFrozen(false), 10000); 
    setPowerUps(prev => ({ ...prev, freezeTime: prev.freezeTime - 1 }));
  };

  const useSkipQuestion = () => {
    if (powerUps.skip < 1) return;
    getNextQuestion();
    setPowerUps(prev => ({ ...prev, skip: prev.skip - 1 }));
  };


  if (isSessionOver) {

  }

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  
  return (
    <div>
      <div className="quiz-session-header">
        <h1 className="page-title" style={{fontSize: '1.5rem'}}>{mode.name} Quiz</h1>
        <div className={`session-timer ${isTimerFrozen ? 'frozen' : ''}`}>
          {isTimerFrozen && ICONS.freeze}
          {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
        </div>
      </div>

      {}
      <div className="power-ups-bar">
          <button className="power-up-btn" onClick={useFiftyFifty} disabled={powerUps.fiftyFifty < 1}>
              {ICONS.fiftyFifty} 50/50 <span>{powerUps.fiftyFifty}</span>
          </button>
          <button className="power-up-btn" onClick={useFreezeTime} disabled={powerUps.freezeTime < 1}>
              {ICONS.freeze} Freeze <span>{powerUps.freezeTime}</span>
          </button>
          <button className="power-up-btn" onClick={useSkipQuestion} disabled={powerUps.skip < 1}>
              {ICONS.skip} Skip <span>{powerUps.skip}</span>
          </button>
      </div>

      <div className="quiz-card">
        <div className="quiz-score-header">
          <span>Score: {score}</span>
          <span className="combo-meter">Combo: {comboCount}x</span>
        </div>
        <h2 className="quiz-question">{quiz.question}</h2>
        <div className="quiz-options">
          {displayedOptions.map((option, index) => {
            let optionClass = "quiz-option-btn";
            if (feedback && option === quiz.answer) {
              optionClass += " correct";
            }
            return <button key={index} onClick={() => handleAnswer(option)} className={optionClass} disabled={!!feedback}>{option}</button>;
          })}
        </div>
        {feedback === 'correct' && <p className="feedback-text feedback-correct">Correct! +{quiz.points}</p>}
        {feedback === 'incorrect' && <p className="feedback-text feedback-incorrect">Incorrect!</p>}
      </div>
    </div>
  );
}


function AnimatedTree() {
  return (
    <div className="animated-tree-container">
      <svg 
        width="150" 
        height="200" 
        viewBox="0 0 150 200" 
        xmlns="http://www.w3.org/2000/svg"
        className="swaying-tree"
      >
        {}
        <path d="M75 120 V 200" stroke="#8B4513" strokeWidth="10" />
        
        {}
        <g className="tree-leaves">
          <circle cx="75" cy="70" r="40" fill="#228B22" />
          <circle cx="50" cy="90" r="35" fill="#32CD32" />
          <circle cx="100" cy="90" r="35" fill="#32CD32" />
          <circle cx="75" cy="110" r="30" fill="#90EE90" />
        </g>
      </svg>
    </div>
  );
}
function LeaderboardPage({ currentUser }) {
  const [activeTab, setActiveTab] = useState('schools');
  const userLeaderboard = [...mockLeaderboard.map(u => u.name === 'CurrentUser' ? { ...u, score: currentUser.score } : u)].sort((a,b) => b.score - a.score);
  const schoolLeaderboard = [...mockSchools].sort((a, b) => b.score - a.score);
  return (
    <div>
      <h1 className="page-title" style={{marginBottom: '1rem'}}>Rankings</h1>
      <div className="tabs">
        <button onClick={() => setActiveTab('schools')} className={`tab-button ${activeTab === 'schools' ? 'active' : ''}`}>Schools</button>
        <button onClick={() => setActiveTab('students')} className={`tab-button ${activeTab === 'students' ? 'active' : ''}`}>Students</button>
      </div>
      <div className="card">
        {activeTab === 'schools' && (
          <div className="leaderboard-list">
            {schoolLeaderboard.map((school, index) => (
              <div key={school.id} className={`leaderboard-item ${school.id === currentUser.schoolId ? 'current-user' : ''}`}>
                <span className="leaderboard-rank">{index + 1}</span>
                <div className="leaderboard-icon">{ICONS.leaf}</div>
                <p className="leaderboard-name">{school.name}</p>
                <p className="leaderboard-score">{school.score} pts</p>
              </div>
            ))}
          </div>
        )}
        {activeTab === 'students' && (
          <div className="leaderboard-list">
            {userLeaderboard.map((player, index) => (
              <div key={index} className={`leaderboard-item ${player.name === 'CurrentUser' ? 'current-user' : ''}`}>
                <span className="leaderboard-rank">{index + 1}</span>
                <div className="leaderboard-avatar">{player.name === 'CurrentUser' ? 'ME' : player.avatar}</div>
                <p className="leaderboard-name">{player.name === 'CurrentUser' ? 'You' : player.name}</p>
                <p className="leaderboard-score">{player.score} pts</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
function ProfileSetupModal({ onSetupComplete }) {
    const [name, setName] = useState('');
    const [schoolId, setSchoolId] = useState(mockSchools[0].id);
    const handleSubmit = (e) => {
        e.preventDefault();
        if(name.trim()) {
            onSetupComplete(name, schoolId);
        }
    };
    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h1 className="modal-title">Welcome to EcoQuest!</h1>
                <p className="modal-description">Let's get you set up.</p>
                <form onSubmit={handleSubmit} className="modal-form">
                    <div className="form-group">
                        <label htmlFor="name" className="form-label">Your Name</label>
                        <input
                            type="text"
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="form-input"
                            placeholder="e.g., Alex Ray"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="school" className="form-label">Your School/College</label>
                        <select
                            id="school"
                            value={schoolId}
                            onChange={(e) => setSchoolId(Number(e.target.value))}
                            className="form-select"
                        >
                            {mockSchools.map(school => (
                                <option key={school.id} value={school.id}>{school.name}</option>
                            ))}
                        </select>
                    </div>
                    <button type="submit" className="btn btn-green">
                        Join the Quest!
                    </button>
                </form>
            </div>
        </div>
    );
}
function ProfilePage({ user, onUpdate }) {
    return (
        <div>
            <h1 className="page-title" style={{marginBottom: '1.5rem'}}>Your Profile</h1>
            <div className="card">
                <h2 className="card-title" style={{fontSize: '1.25rem'}}>{user.name}</h2>
                <p className="card-description" style={{marginTop: '-0.5rem'}}>{mockSchools.find(s => s.id === user.schoolId)?.name}</p>
                <p style={{marginTop: '1rem', fontWeight: '700', color: '#16a34a'}}>Total Score: {user.score}</p>
                <button onClick={() => alert('Profile editing is not yet implemented!')} className="btn-dark" style={{width: 'auto', marginTop: '1.5rem'}}>
                    Edit Profile
                </button>
            </div>
        </div>
    );
}


function ImpactPage({ user, setPage, certificates }) { // Now receives certificates
    const co2Saved = Math.round(user.score * 0.4);
    const treesEquivalent = Math.floor(co2Saved / 25);
    const schoolRank = 3;
    const earnedCerts = certificates.filter(c => c.awarded).length; // Calculates from state

    return (
        <div>
            <h1 className="page-title" style={{marginBottom: '1.5rem'}}>See Your Impact</h1>
            <div className="impact-grid">
                <div className="card impact-card">
                    <h2 className="impact-card-title" style={{color: '#15803d'}}>This Week You Saved</h2>
                    <p className="impact-card-value impact-card-value-green">{co2Saved}<span style={{fontSize: '1.5rem'}}>kg</span></p>
                    <p className="page-subtitle">of CO₂ emissions!</p>
                </div>
                <div className="card impact-card">
                    <h2 className="impact-card-title" style={{color: '#1d4ed8'}}>Your School's Rank</h2>
                    <p className="impact-card-value impact-card-value-blue">#{schoolRank}</p>
                    <p className="page-subtitle">in the national league!</p>
                </div>
            </div>

            <div className="card eco-translator-card">
                <h2 className="card-title" style={{fontSize: '1.5rem'}}>Eco Translator</h2>
                <div className="translator-content">
                    <p style={{fontSize: '1.25rem', fontWeight: 600}}>{co2Saved}kg CO₂ Saved</p>
                    <p style={{fontSize: '1.5rem'}}>=</p>
                    <div className="translator-result">
                        <span>{ICONS.tree}</span>
                        <span>{treesEquivalent} Trees Planted</span>
                    </div>
                </div>
            </div>

            <div style={{marginTop: '2rem'}}>
                <div className="card" style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
                   <div style={{color: '#eab308', fontSize: '1.875rem'}}>{ICONS.certificate}</div>
                   <div>
                       <h3 className="card-title" style={{marginBottom: '0', fontSize: '1.125rem'}}>Your Achievements</h3>
                       <p className="page-subtitle" style={{fontSize: '0.875rem'}}>You have earned {earnedCerts} certificates. Keep it up!</p>
                   </div>
                   <button onClick={() => setPage('certificates')} className="btn btn-secondary" style={{marginLeft: 'auto'}}>
                       View All
                   </button>
                </div>
            </div>
        </div>
    );
}

function CertificatesPage({ certificates, onSelectCertificate }) {
    return (
        <div>
            <h1 className="page-title" style={{marginBottom: '1.5rem'}}>Your Certificates</h1>
            <div className="certificates-grid">
                {certificates.map(cert => (
                    <div 
                        key={cert.id} 
                        className={`certificate-card ${cert.awarded ? 'awarded' : 'locked'}`}
                        onClick={() => cert.awarded && onSelectCertificate(cert)}
                    >
                        <div className="certificate-content">
                            <div className={`certificate-icon ${cert.awarded ? 'awarded' : 'locked'}`}>
                                {cert.awarded ? ICONS.certificate : ICONS.lock}
                            </div>
                            <div>
                                <h2 className={`card-title certificate-title ${cert.awarded ? 'awarded' : 'locked'}`} style={{fontSize: '1.125rem', marginBottom: '0.25rem'}}>{cert.title}</h2>
                                <p className={`card-description certificate-desc ${cert.awarded ? 'awarded' : 'locked'}`} style={{fontSize: '0.875rem', marginBottom: 0}}>{cert.description}</p>
                                {cert.awarded && <p className="certificate-date">Awarded: {cert.date}</p>}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function CertificateDetailModal({ certificate, user, onClose }) {
    return (
        <div className="certificate-modal-overlay" onClick={onClose}>
            <div className="certificate-modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="certificate-modal-close" onClick={onClose}>&times;</button>
                
                <div className="certificate-header">
                    <h1 className="certificate-title">{certificate.title}</h1>
                    <p className="certificate-awarded-to">This certificate is proudly awarded to</p>
                    <p className="certificate-username">{user.name}</p>
                </div>

                <p className="certificate-description">
                    For outstanding achievement and dedication to environmental consciousness, having successfully met the requirements for the "{certificate.title}" award.
                </p>

                <div className="certificate-footer">
                    <span>Awarded on: {certificate.date}</span>
                    <strong>EcoQuest</strong>
                </div>

                <div className="certificate-buttons">
                    <button className="btn btn-green" style={{width: 'auto', padding: '0.5rem 1.5rem'}} onClick={() => alert('Download feature coming soon!')}>Download</button>
                    <button className="btn btn-secondary" style={{width: 'auto', padding: '0.5rem 1.5rem'}} onClick={() => alert('Share feature coming soon!')}>Share</button>
                </div>
            </div>
        </div>
    );
}


function Notification({ message }) {
    return (
        <div className="notification-toast">
            {ICONS.star} {message}
        </div>
    );
}


function CommunityFeedPage({ posts, onNewPost, currentUser }) {
  return (
      <div className="community-feed">
          <h1 className="page-title" style={{ marginBottom: '1.5rem' }}>Community Feed</h1>
          <CreatePostForm onNewPost={onNewPost} currentUser={currentUser} />
          <div className="feed-posts-list">
              {posts.map(post => (
                  <PostCard key={post.id} post={post} />
              ))}
          </div>
      </div>
  );
}

function CreatePostForm({ onNewPost, currentUser }) {
  const [content, setContent] = useState('');

  const handleSubmit = (e) => {
      e.preventDefault();
      onNewPost(content);
      setContent('');
  };

  return (
      <div className="create-post-card card">
          <form onSubmit={handleSubmit} className="create-post-form">
              <div className="create-post-input-wrapper">
                  <div className="leaderboard-avatar" style={{ flexShrink: 0 }}>{currentUser.name.substring(0, 2).toUpperCase()}</div>
                  <textarea
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder="Share your latest eco-friendly action..."
                      className="create-post-textarea"
                      rows="3"
                  />
              </div>
              <button type="submit" className="btn btn-green" style={{ width: 'auto', padding: '0.5rem 1.5rem', marginLeft: 'auto' }} disabled={!content.trim()}>
                  Post
              </button>
          </form>
      </div>
  );
}

function PostCard({ post }) {
  return (
      <div className="post-card card">
          <div className="post-header">
              <div className="leaderboard-avatar">{post.authorAvatar}</div>
              <div className="post-author-info">
                  <span className="post-author-name">{post.authorName}</span>
                  <span className="post-meta">{post.schoolName} &middot; {post.timestamp}</span>
              </div>
          </div>
          <p className="post-content">{post.content}</p>
          <div className="post-footer">
              <button className="post-action-button">
                  {ICONS.heart}
                  <span>{post.likes}</span>
              </button>
              <button className="post-action-button">
                  {ICONS.comment}
                  <span>{post.commentsCount}</span>
              </button>
          </div>
      </div>
  );
}