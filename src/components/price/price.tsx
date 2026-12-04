interface Props{
    calculatePrice: number;
}
const Price = (props: Props) => {
    const {calculatePrice} = props;

    return (
        <p className="total-price">Price: {calculatePrice}</p>
    )
}

export default Price