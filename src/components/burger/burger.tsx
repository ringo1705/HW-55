import "./burger.css";

interface Props {
    ingredients: {
        name: string;
        count: number;
    }[];
}

const Burger = (props: Props) => {
    const {ingredients} = props;

    const layers = [];

    for (const ingredient of ingredients) {

        for (let i = 0; i < ingredient.count; i++) {
            layers.push(
                <div
                    key={ingredient.name + i}
                    className={ingredient.name}
                ></div>
            );
        }

    }

    return (
        <div className="Burger">
            <div className="BreadTop">
                <div className="Seeds1"></div>
                <div className="Seeds2"></div>
            </div>

             {layers}

            <div className="BreadBottom"></div>
        </div>
    );
};

export default Burger;