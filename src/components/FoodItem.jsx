import styles from './food.module.css';
export default function FoodItem({ food, setfoodid }) {
  return (
    <div className={styles.fooditem}>
      <img src={food.image} alt={food.title} />
      <div className={styles.foodinfo}>
        <p>{food.title}</p>
      </div>
      <button  onClick={() => setfoodid(food.id)} className={styles.itemButton}>View Recipe</button>
    </div>
  )
}
