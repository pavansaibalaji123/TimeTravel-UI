import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import SignUp from "./pages/SignUp";
import SignUpAdvanced from "./pages/SignUpAdvanced";
import SignIn from "./pages/SignIn";
import Home from "./pages/Home";
import Profile from "./components/Profile";
import PageNotFound from "./pages/PageNotFound"; // Add this import
import "bootstrap/dist/css/bootstrap.min.css";
import { useAuth } from "./context/AuthContext";
import "./App.css"

function App() {
  const { user } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SignUpAdvanced />} />
        <Route path="/quick-signup" element={<SignUp />} />
        
        <Route path="/signin" element={!user ? <SignIn /> : <Navigate to="/home" />} />
        
        <Route path="/home" element={user ? <Home /> : <Navigate to="/signin" />} />
        
        <Route path="/profile" element={user ? <Profile /> : <Navigate to="/signin" />} />
        
        <Route path="*" element={<PageNotFound />} /> {/* Add this catch-all route */}
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;