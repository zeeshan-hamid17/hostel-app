import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Search from './pages/Search';
import HostelDetail from './pages/HostelDetail';
import OwnerOnboarding from './pages/OwnerOnboarding';
import Account from './pages/Account';
import OwnerDashboard from './pages/OwnerDashboard';
import AdminConsole from './pages/AdminConsole';
import ChatWidget from './components/ChatWidget';
import EnhancedAIChat from './components/EnhancedAIChat';
import NotificationsTray from './components/NotificationsTray';
import RoommateMatcher from './components/RoommateMatcher';
import AdminQueue from './components/AdminQueue';
import { UserProvider } from './contexts/UserContext';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    // Mock user login - in real app, check localStorage/session
    const mockUser = {
      id: '1',
      type: 'student', // student | owner | admin
      name: 'Ahmed Hassan',
      email: 'ahmed@example.com',
      universityId: 'pu-lahore',
      preferences: {
        budget: [15000, 35000],
        shared: true,
        gender: 'male'
      }
    };
    setUser(mockUser);

    // Mock notifications
    setNotifications([
      { id: '1', type: 'message', title: 'New message from Green Valley Hostel', time: '5m ago', read: false },
      { id: '2', type: 'verification', title: 'Your listing verification is complete', time: '1h ago', read: false }
    ]);
  }, []);

  return (
    <UserProvider value={{ user, setUser }}>
      <Router>
        <div className="App">
          <Layout>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/search" element={<Search />} />
              <Route path="/hostel/:id" element={<HostelDetail />} />
              <Route path="/roommate-matcher" element={<RoommateMatcher />} />
              <Route path="/ai-chat" element={<ChatWidget user={user} />} />
              <Route path="/owner/new" element={<OwnerOnboarding />} />
              <Route path="/account" element={<Account />} />
              <Route path="/owner/dashboard" element={<OwnerDashboard />} />
              <Route path="/admin" element={<AdminConsole />} />
              <Route path="/admin/queue" element={<AdminQueue />} />
            </Routes>
          </Layout>
          
          <EnhancedAIChat user={user} universityId={user?.universityId} />
          <NotificationsTray 
            notifications={notifications} 
            onMarkAsRead={(id) => {
              setNotifications(prev => 
                prev.map(n => n.id === id ? { ...n, read: true } : n)
              );
            }}
          />
        </div>
      </Router>
    </UserProvider>
  );
}

export default App;