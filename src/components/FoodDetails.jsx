import React, { useEffect, useState} from 'react';
import styles from './food.module.css';
export default function FoodDetails( { foodid } ) {
  const [Food, setFood] = React.useState({});
  const URL = `https://api.spoonacular.com/recipes/${foodid}/information`
  const API_KEY = "0a1298cc75b94255baa3cbd18c6aa7de";
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(`${URL}?apiKey=${API_KEY}`);
        const text = await response.text();
        try {
          const data = JSON.parse(text);
          console.log(data);
          setFood(data);
          setIsLoading(false);
        } catch (jsonError) {
          console.error('Raw response:', text);
          console.error('JSON parse error:', jsonError);
        }
      } catch (error) {
        console.error('Fetch error:', error);
      }
    }
    fetchData();
  }, [foodid]);
  return (
    <div className={styles.foodDetails}>
      <div className={styles.recipeCard}>
        <h1 className={styles.recipeName}>{Food.title}</h1>
        <img className={styles.recipeImage} src={Food.image} alt={Food.title} />
      <div className={styles.recipeDetails}>
        <div>
          <h2>Ingredients</h2>
          {Array.isArray(Food.extendedIngredients) && Food.extendedIngredients.length > 0 ? (
            <ul className={styles.ingredientList}>
              {Food.extendedIngredients.map((ingredient) => (
                <li key={ingredient.id} className={styles.ingredientItem}>
                  {ingredient.image && (
                    <img src={`https://spoonacular.com/cdn/ingredients_100x100/${ingredient.image}`} alt={ingredient.name} style={{width: '40px', verticalAlign: 'middle'}} />
                  )}
                  <span>{ingredient.name}</span>{' '}
                  <span>{ingredient.amount} {ingredient.unit}</span>{' '}
                </li>
              ))}
            </ul>
          ) : (
            <p>No ingredients available.</p>
          )}
        </div>
      </div>
         <div>
           <span> $ {Food.pricePerServing / 100 } Per Serving</span>
         </div>
      </div>
      <div>
        <h2>Instructions</h2>
        <div className={styles.instructions}>
          <ol>
            {isLoading ? <p>Loading...</p> :
            (Food.analyzedInstructions[0].steps.map((step ) => (
            <li key={step.number}>{step.step}</li>
             )))}
          </ol>
        </div>
      </div>
    </div>
   
  );
}
