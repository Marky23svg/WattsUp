import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Welcome from './pages/Welcome';
import Home from './pages/Home';
import LearnMore from './pages/LearnMore';
import Preloader from "./components/Preloader";
import RouteTransition from "./components/PageTransition";

function App() {
  return (
    <Preloader>
      <Router>
        <RouteTransition>
          <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/home" element={<Home />} />
            <Route path="/learn-more" element={<LearnMore />} />
          </Routes>
        </RouteTransition>
      </Router>
    </Preloader>
  )
}

export default App