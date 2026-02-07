import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ManagementBoard from './pages/ManagementBoard';
import ManagementDetail from './pages/ManagementDetail';
import MarketplaceBoard from './pages/MarketplaceBoard';
import MarketplaceDetail from './pages/MarketplaceDetail';
import CreatePost from './pages/CreatePost';
import EditPost from './pages/EditPost';
import { useEffect } from 'react';
import { initAnonymousAuth } from './firebase/config';
import { useAuthStore } from './store/authStore';

function App() {
  const { setUser, setLoading } = useAuthStore();

  useEffect(() => {
    // Auto-login anonymously for demo purposes
    initAnonymousAuth().then(user => {
      setUser(user);
      setLoading(false);
    }).catch(console.error);
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/management" element={<ManagementBoard />} />
        <Route path="/management/:id" element={<ManagementDetail />} />
        <Route path="/marketplace" element={<MarketplaceBoard />} />
        <Route path="/marketplace/:id" element={<MarketplaceDetail />} />
        <Route path="/create-post" element={<CreatePost />} />
        <Route path="/edit-post/:id" element={<EditPost />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
