import { BrowserRouter, Routes, Route, useNavigate, useParams } from 'react-router-dom'
import Dashboard from './components/Dashboard'
import DocumentExplanation from './components/DocumentExplanation'
import DeadlineTracker from './components/DeadlineTracker'

const DashboardWrapper = () => {
  const navigate = useNavigate();
  return (
    <Dashboard 
      onViewDocument={(id) => navigate(`/documents/${id}`)} 
      onViewDeadlines={() => navigate('/deadlines')} 
    />
  );
};

const ExplanationWrapper = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  return (
    <DocumentExplanation 
      documentId={parseInt(id || '0')} 
      onBack={() => navigate('/')} 
    />
  );
};

const DeadlineTrackerWrapper = () => {
  const navigate = useNavigate();
  return (
    <DeadlineTracker 
      onBack={() => navigate('/')} 
    />
  );
};

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path="/" element={<DashboardWrapper />} />
          <Route path="/documents/:id" element={<ExplanationWrapper />} />
          <Route path="/deadlines" element={<DeadlineTrackerWrapper />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
