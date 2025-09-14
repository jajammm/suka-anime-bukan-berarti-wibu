import './App.css'
import AnimeList from './components/AnimeList';
import PageLayout from './layouts/page';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AnimeDetail from './pages/AnimeDetail';

function App() {
  return (
    <Router>
      <PageLayout>
        <h1 className="brand-title text-primary text-3xl font-bold">Welcome to Anime</h1>
        <Routes>
          <Route path="/" element={<AnimeList />} />
          <Route path="/anime/:id" element={<AnimeDetail />} />
        </Routes>
      </PageLayout>
    </Router>
  );
}

export default App
