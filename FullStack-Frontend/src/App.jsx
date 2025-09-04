import './App.css';
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./layout/Navbar";
import Home from './pages/Home';
import { BrowserRouter as Router, Routes, Route } from "react-router"; // FIXED
import AddUsers from './users/AddUsers';
import EditUsers from './users/EditUsers';
import ViewUsers from './users/ViewUsers';

function App() {
  return (
    <div className="App">
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/adduser" element={<AddUsers />} />
          <Route path="/edituser/:id" element={<EditUsers />} />
          <Route path="/viewtuser/:id" element={<ViewUsers />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
