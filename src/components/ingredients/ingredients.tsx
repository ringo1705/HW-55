import "./ingredients.css";

interface Props {
    image: string;
    name: string;
    count: number;
}


const Ingredient = (props: Props) => {
    const {name, image, count} = props;

    return (
        <div className="ingredient">
            <button>
                <img src={image} alt={name} />
                {name}
            </button>
            <span>x{count}</span>
            <button>🗑️</button>
        </div>
    );
};

export default Ingredient;