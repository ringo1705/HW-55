import Burger from "../burger/burger.tsx";
import Price from "../price/price.tsx";
import "./burgerBuilder.css";
import Ingredient from "../ingredients/ingredients.tsx";
import pattyImage from "../../assets/patty.jpg";
import cheeseImage from "../../assets/cheese.jpg";
import lettuceImage from "../../assets/lettuce.jpg";
import baconImage from "../../assets/bacon.jpg";

const BurgerBuilder = () => {
    return (
        <div className="burger-builder">
            <div className="ingredients-container">
                <h2>Ingredients</h2>

                <Ingredient image={pattyImage} name="Patty" count={0} />
                <Ingredient image={cheeseImage} name="Cheese" count={0} />
                <Ingredient image={lettuceImage} name="Lettuce" count={0} />
                <Ingredient image={baconImage} name="Bacon" count={0} />
            </div>

            <div className="burger-container">
                <h2>Burger</h2>
                <Burger />
                <Price />
            </div>
        </div>
    );
};

export default BurgerBuilder;