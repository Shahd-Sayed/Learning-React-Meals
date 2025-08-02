import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Landing from "./components/Landing";
import MainContent from "./components/MainContent";
import MainContentDetails from "./components/MainContentDetails";

function App() {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchLetter, setSearchLetter] = useState("");

  return (
    <Router>
      <Header setSearchLetter={setSearchLetter} />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Landing setSelectedCategory={setSelectedCategory} />
              <MainContent selectedCategory={selectedCategory} searchLetter={searchLetter} />
            </>
          }
        />
        <Route path="/meal/:id" element={<MainContentDetails />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
