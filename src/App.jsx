import { Route, Routes } from 'react-router-dom';
import LoginPage from './Pages/LoginPage';
import RegPage from './Pages/RegPage';
import Home from './Pages/Home';
import Jobpage from './Pages/Jobpage';
import JobDetail from './Pages/Jobdetail';
import Apply from './Pages/Apply';
import ApplicationsPage from './Pages/Apppage';
import Myprofile from './Pages/Myprofile';
import EducationUpdateForm from './Components/Eduupdform';
import ProjectUpdateForm from './Components/Proupdform';
import ExperienceUpdateForm from './Components/Expupdform';
import Resume from './Pages/Resume';
import ResCreate from './Pages/ResCreate';
import PublicResume from './Pages/PublicResume';
import Interview from './Pages/Interview';
import InterviewPage from './Components/Intpage';
import RecruiterDashboard from './Rec_pages/RecruiterDashboard';
import Errorpage from './Components/errorpage';
import ProtectedRoute from './Components/ProtectedRoute';
import LoginFirst from './Components/LoginFirst';
import Logout from './Pages/Logout';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/logout" element={<Logout />} />
      <Route path="/register" element={<RegPage />} />
      <Route path="/login-required" element={<LoginFirst />} />
      <Route path="/public/resume/:slug" element={<PublicResume />} />
      
      <Route element={<ProtectedRoute />}>
        <Route path="/recruiter" element={<RecruiterDashboard />} />
        <Route path="/profile" element={<Myprofile />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/resume/createres" element={<ResCreate />} />
        <Route path="/resume/createres/:id" element={<ResCreate />} />
        <Route path="/jobs" element={<Jobpage />} />
        <Route path="/applications" element={<ApplicationsPage />} />
        <Route path="/interview" element={<Interview />} />
        <Route path="/interview/session" element={<InterviewPage />} />
        <Route path="/jobs/:id" element={<JobDetail />} />
        <Route path="/apply/:id" element={<Apply />} />
        <Route path="/edu/:id" element={<EducationUpdateForm />} />
        <Route path="/project/:id" element={<ProjectUpdateForm />} />
        <Route path="/exp/:id" element={<ExperienceUpdateForm />} />
      </Route>
      <Route path="*" element={<Errorpage />} />
    </Routes>
  );
}

export default App;
