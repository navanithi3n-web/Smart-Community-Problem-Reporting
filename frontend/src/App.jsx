import { BrowserRouter, Routes, Route } from "react-router-dom";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import AddComplaint from "./pages/AddComplaint.jsx";
import AllComplaints from "./pages/AllComplaints.jsx";
import Users from "./pages/Users.jsx";

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="add-complaint" element={<AddComplaint />} />
            <Route path="complaints" element={<AllComplaints />} />
            <Route path="users" element={<Users />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
