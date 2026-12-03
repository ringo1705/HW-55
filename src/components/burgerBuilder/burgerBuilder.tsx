import Burger from "../burger/burger.tsx";
import Price from "../price/price.tsx";
import "./burgerBuilder.css";
import Ingredient from "../ingredients/ingredients.tsx";
import pattyImage from "../../assets/patty.jpg";
import cheeseImage from "../../assets/cheese.jpg";
import lettuceImage from "../../assets/lettuce.jpg";
import baconImage from "../../assets/bacon.jpg";
import {useState} from "react";

interface IngredientType {
    name: string,
    price: number,
    image: string,
    id: string
}

const INGREDIENTS: IngredientType[] = [
    {name: 'Patty', price: 100, image: pattyImage, id: crypto.randomUUID()},
    {name: 'Cheese', price: 30, image: cheeseImage, id: crypto.randomUUID()},
    {name: 'Lettuce', price: 15, image: lettuceImage, id: crypto.randomUUID()},
    {name: 'Bacon', price: 60, image: baconImage, id: crypto.randomUUID()}
];

const BurgerBuilder = () => {
    const [ingredients, setIngredients] = useState([
        {
            name: 'Patty',
            count: 0
        },
        {
            name: 'Cheese',
            count: 0
        }
        ,
        {
            name: 'Lettuce',
            count: 0
        }
        ,
        {
            name: 'Bacon',
            count: 0
        }
    ]);

return (
    <div className="burger-builder">
        <div className="ingredients-container">
            <h2>Ingredients</h2>
            {INGREDIENTS.map((ingredient) =>
                <Ingredient
                    key={ingredient.id}
                    name={ingredient.name}
                    image={ingredient.image}
                    count={0}
                />
            )}
        </div>

        <div className="burger-container">
            <h2>Burger</h2>
            <Burger/>
            <Price/>
        </div>
    </div>
);
}
;

export default BurgerBuilder;