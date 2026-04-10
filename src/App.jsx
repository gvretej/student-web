import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import StudentPortal from './pages/StudentPortal';
import Events from './pages/Events';
import Courses from './pages/Courses';
import Facilities from './pages/Facilities';
import './index.css'; // Global styles

function App() {
  return (
    <Router>
      <Navbar />
      <div className="page-wrapper container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/portal" element={<StudentPortal />} />
          <Route path="/events" element={<Events />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/facilities" element={<Facilities />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
