import { Container } from "react-bootstrap";
import "../layouts/MainContent.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function MainContent({ selectedCategory, searchLetter }) {
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    async function getMeals() {
      try {
        let data;

        if (searchLetter && searchLetter.length === 1) {
          const res = await fetch(
            `https://www.themealdb.com/api/json/v1/1/search.php?f=${searchLetter}`
          );
          data = await res.json();
        } else if (selectedCategory) {
          const res = await fetch(
            `https://www.themealdb.com/api/json/v1/1/filter.php?c=${selectedCategory}`
          );
          data = await res.json();
        }

        setMeals(data?.meals || []);
      } catch (err) {
        console.error("Error fetching meals:", err);
        setMeals([]);
      }
    }
    getMeals();
  }, [selectedCategory, searchLetter]);

  return (
    <main>
      <Container>
        <div className="cards">
          {meals.length > 0 ? (
            meals.map((meal) => (
              <div className="card" data-id={meal.idMeal} key={meal.idMeal}>
                <img src={meal.strMealThumb} alt="Meal" loading="lazy" />
                <div className="card_body">
                  <h3>{meal.strMeal}</h3>
                  <Link to={`/meal/${meal.idMeal}`}>
                    <button className="btns"> Read More</button>
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <p>No meals found.</p>
          )}
        </div>
      </Container>
    </main>
  );
}

export default MainContent;
