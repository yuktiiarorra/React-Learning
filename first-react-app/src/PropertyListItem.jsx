export default function PropertyListItem({ name, price, rating }) {
    return (
        <div>
            <h2>{name}</h2>
            <h3>${price} a night</h3>
            <h4>{rating}&#9733;</h4>
        </div>
    )
}