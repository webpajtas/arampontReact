import './App.css';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import HomePage from './pages/homePage/HomePage';

function App() {
  return (
    <div className="App">

      <BrowserRouter>

        <Routes>

          <Route path="/" element={<HomePage />} />

        </Routes>

      </BrowserRouter>

    </div>
  );
}

export default App;
