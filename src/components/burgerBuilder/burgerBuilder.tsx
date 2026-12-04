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
}

const INGREDIENTS: IngredientType[] = [
    {name: 'Meat', price: 100, image: pattyImage},
    {name: 'Cheese', price: 30, image: cheeseImage},
    {name: 'Salad', price: 15, image: lettuceImage},
    {name: 'Bacon', price: 60, image: baconImage}
];

const BurgerBuilder = () => {
    const [ingredients, setIngredients] = useState([
        {
            name: 'Meat',
            count: 0
        },
        {
            name: 'Cheese',
            count: 0
        }
        ,
        {
            name: 'Salad',
            count: 0
        }
        ,
        {
            name: 'Bacon',
            count: 0
        }
    ]);

    const increaseNumber = (name: string) => {
        setIngredients(prev => prev.map(materials => {
            return materials.name === name ? {
                ...materials,
                count: materials.count + 1
            } : materials;
        }));
    }

    const decreaseNumber = (name: string) => {
        setIngredients(prev => prev.map(materials => {
            return materials.name === name && materials.count > 0 ? {
                ...materials,
                count: materials.count - 1
            } : materials;
        }));
    }

        const calculatePrice = () => {
            return ingredients.reduce((acc, item) => {

                const price = INGREDIENTS.find(
                    (ingredient) => ingredient.name === item.name
                )?.price ?? 0;

                return acc + (price * item.count);

            }, 30);
        }

        return (
            <div className="burger-builder">
                <div className="ingredients-container">
                    <h2>Ingredients</h2>

                    {INGREDIENTS.map((ingredient) => {

                        const currentCount = ingredients.find(
                            (item) => item.name === ingredient.name
                        )?.count ?? 0;


                        return (
                            <Ingredient
                                key={ingredient.name}
                                name={ingredient.name}
                                image={ingredient.image}
                                count={currentCount}
                                onIncreaseNumber={() => increaseNumber(ingredient.name)}
                                onDecreaseNumber={() => decreaseNumber(ingredient.name)}
                            />
                        );
                    })}
                </div>

                <div className="burger-container">
                    <h2>Burger</h2>
                    <Burger ingredients={ingredients}/>
                    <Price calculatePrice={calculatePrice()}/>
                </div>
            </div>
        );
}
;

export default BurgerBuilder;