import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./auth/useAuth";

import MainLayout from "./components/MainLayout";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import LanguageList from "./pages/Languages";
import LessonList from "./pages/Lessons";
import LessonPlayer from "./pages/LessonContent";
import LessonContent from './pages/LessonContent';

import Listening from "./pages/Listening";
import Reading from "./pages/Reading";
import Speaking from "./pages/Speaking";
import Writing from "./pages/Writing";
import Quiz from "./pages/Quiz";
import Progress from "./pages/Progress";

const PrivateRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
};

function App() {
  const { user } = useAuth();

  return (
    <Router>
      <Routes>

       
        <Route
          path="/"
          element={
            user
              ? <Navigate to="/home" replace />
              : <Navigate to="/login" replace />
          }
        />

       
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        
        <Route
          element={
            <PrivateRoute>
              <MainLayout />
            </PrivateRoute>
          }
        >
          <Route path="/home" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/languages" element={<LanguageList />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/progress" element={<Progress />} />

          <Route path="/lessons/:languageCode" element={<LessonList />} />
          <Route path="/lesson/:lessonId" element={<LessonPlayer />} />
          <Route path="/lessons/:lang/:lessonId" element={<LessonContent />} />

          <Route path="/listening/:lessonId" element={<Listening />} />
          <Route path="/reading/:lessonId" element={<Reading />} />
          <Route path="/speaking/:lessonId" element={<Speaking />} />
          <Route path="/writing/:lessonId" element={<Writing />} />
          <Route path="/quiz/:lessonId" element={<Quiz />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
