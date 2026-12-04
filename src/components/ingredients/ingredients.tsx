import "./ingredients.css";
import type {MouseEventHandler} from "react";

interface Props {
    image: string;
    name: string;
    count: number;
    onIncreaseNumber: MouseEventHandler
}


const Ingredient = (props: Props) => {
    const {name, image, count, onIncreaseNumber} = props;

    return (
        <div className="ingredient">
            <button onClick={ onIncreaseNumber }>
                <img src={image} alt={name} />
                {name}
            </button>
            <span>x{count}</span>
            <button>🗑️</button>
        </div>
    );
};

export default Ingredient;