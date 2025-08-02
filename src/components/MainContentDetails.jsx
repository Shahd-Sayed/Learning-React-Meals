import { Container } from "react-bootstrap";
import "../layouts/MainContentDetails.css";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function MainContentDetails() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);

  useEffect(() => {
    async function getMealDetails() {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
      );
      const data = await res.json();
      setMeal(data.meals[0]);
    }

    getMealDetails();
  }, [id]);
  if (!meal) return <p>Loading...</p>;

  return (
    <main>
      <Container className="overlay">
        <div className="card_details">
          <h1>{meal.strMeal}</h1>
          <hr />
          <div className="categoryArea">
            <p>
              <b>Category:</b> {meal.strCategory}
            </p>
            <p>
              <b>Area:</b> {meal.strArea}
            </p>
          </div>
          <img src={meal.strMealThumb} alt={meal.strMeal} loading="lazy" />
          <div className="ingredinets">
            <h5>Ingredients</h5>
            <ul>
              {Array.from({ length: 20 }, (_, i) => i + 1)
                .map((i) => ({
                  ingredient: meal[`strIngredient${i}`],
                  measure: meal[`strMeasure${i}`],
                }))
                .filter((item) => item.ingredient)
                .map((item, index) => (
                  <li key={index}>
                    {item.ingredient} - {item.measure}
                  </li>
                ))}
            </ul>
          </div>
          <div className="instructions">
            <h5>Instructions</h5>
            <p>{meal.strInstructions}</p>
          </div>
          {meal.strYoutube && (
            <div className="links">
              <a
                href={meal.strYoutube}
                target="_blank"
                rel="noopener noreferrer">
                Watch Video Recipe on Youtube
              </a>
            </div>
          )}
        </div>
      </Container>
    </main>
  );
}

export default MainContentDetails;
