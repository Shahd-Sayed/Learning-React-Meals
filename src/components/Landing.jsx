import { Container } from "react-bootstrap";
import image from "../assets/chef-5.png";
import "../layouts/Landing.css";
import { useEffect, useState } from "react";

function Landing({ setSelectedCategory }) {
  const [category, setCategory] = useState([]);
  const [selected, setSelected] = useState("");

  useEffect(() => {
    async function getCategory() {
      let data = await fetch("https://www.themealdb.com/api/json/v1/1/list.php?c=list");
      let response = await data.json();
      setCategory(response.meals);
    }

    getCategory();
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("category");
    if (saved) {
      setSelected(saved);
      setSelectedCategory(saved);
    }
  }, []);

  const handleChange = (e) => {
    const selectedValue = e.target.value;
    setSelected(selectedValue); 
    localStorage.setItem("category", selectedValue); 
    setSelectedCategory(selectedValue); 
  };

  return (
    <div className="all">
      <Container>
        <div className="flex">
          <div className="chef">
            <h3>
              Welcome to <span>Our Book Recipes</span>
            </h3>
            <img src={image} alt="img" />
          </div>
          <select id="dropmenu" value={selected} onChange={handleChange}>
            <option disabled value="">
              Select Your Meal
            </option>
            {category.map((categ, index) => (
              <option key={index} value={categ.strCategory}>
                {categ.strCategory}
              </option>
            ))}
          </select>
        </div>
      </Container>
    </div>
  );
}

export default Landing;
