import FoodList from "./components/FoodList";
import Search from "./components/Search"
import Nav from "./components/Nav";
import styles from './components/food.module.css';
import { useState } from "react"
import Container from "./components/Container";
import InnerContainer from "./components/InnerContainer";
import FoodDetails from "./components/FoodDetails";
export default function App() {
  const [foodData, setFoodData] = useState([]);
  const [foodId, setFoodId] = useState("");
  return (
    <div className={styles.appjs}>
      <Nav />
      <Search foodData={foodData} setFoodData={setFoodData} />
      <Container>
        <InnerContainer >
          <FoodList foodData={foodData} setfoodid={setFoodId} />
        </InnerContainer>
        <InnerContainer >
          <FoodDetails foodid={foodId} />
        </InnerContainer>
      </Container>
    </div>
  )
}