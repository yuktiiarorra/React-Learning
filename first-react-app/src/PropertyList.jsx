import "./PropertyList.css";
import PropertyListItem from "./PropertyListItem"
export default function PropertyList({ properties }) {
    return (
        <div className="PropertyList">
                {properties.map((p) => (
                    <PropertyListItem
                        key={p.id}
                        name={p.name}
                        price={p.price}
                        rating={p.rating}
                    />
                ))}
        </div>
    )
}

// function ShoppingList({ items }) {
//     return (
//         <ul>
//             {items.map((i) => (
//                 <ShoppingListItem
//                     key={i.id}
//                     item={i.item}
//                     quantity={i.quantity}
//                     completed={i.completed}
//                 />
//                 // <ShoppingListItem key={i.id} {...i} />
//             ))}
//         </ul>