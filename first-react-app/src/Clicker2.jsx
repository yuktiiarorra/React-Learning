export default function Clicker2({ message, buttonText }) {
    const handleClick = () => {
        alert(message);
    }
    return (
        <button onClick={handleClick}>{ buttonText }</button>
    );
}

// export default function Clicker2({ message, buttonText }) {
//     return (
//         <button onClick={() => alert(message)}>{ buttonText }</button>
//     );
// }