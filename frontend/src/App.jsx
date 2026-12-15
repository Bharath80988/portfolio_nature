import { BrowserRouter, Route, Routes } from 'react-router-dom';
import PortfolioWorldPage from './pages/PortfolioWorldPage';
import StudioTrainerPage from './pages/StudioTrainerPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PortfolioWorldPage />} />
        <Route path="/studio" element={<StudioTrainerPage />} />
        <Route path="*" element={<PortfolioWorldPage />} />
      </Routes>
    </BrowserRouter>
  );
}
