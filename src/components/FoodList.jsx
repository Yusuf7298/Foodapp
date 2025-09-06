import React from 'react';
import styles from './food.module.css';
import FoodItem from './FoodItem';
export default function FoodList({ foodData , setfoodid }) {
    return (
        <div>
            {foodData.map((food) => (
                <FoodItem key={food.id} food={food} setfoodid={setfoodid} />
            ))}
        </div>
    );
}
