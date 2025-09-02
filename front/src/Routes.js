import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { Main } from "./pages/main";

export const Links = () => (
  <Router>
    <Routes>
      <Route path="/" element={<Main />} />
    </Routes>
  </Router>
);
