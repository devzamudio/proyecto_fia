import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { UninformedSearch } from './pages/UninformedSearch';
import { InformedSearch } from './pages/InformedSearch';
import { LocalSearch } from './pages/LocalSearch';
import { AdversarialSearch } from './pages/AdversarialSearch';
import { TheoryPage } from './pages/TheoryPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/no-informada" replace />} />
          <Route path="no-informada" element={<UninformedSearch />} />
          <Route path="informada" element={<InformedSearch />} />
          <Route path="local" element={<LocalSearch />} />
          <Route path="adversaria" element={<AdversarialSearch />} />
          <Route path="teoria/:module" element={<TheoryPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
