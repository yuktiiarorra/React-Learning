import { useState } from "react";

export default function ScoreKeeperNPlayers({ players = 3, target = 5}) {

    const [scores, setScores] = useState(new Array(players).fill(0));

    // const increasePlayerScore = ((idx) => {
    //     setScores((prevScores) => {
    //         const copy = [...prevScores];
    //         copy[idx] += 1;
    //         return copy;
    //     });
    // });

    const increasePlayerScore = ((idx) => {
        setScores((prevScores) => {
            return prevScores.map((score, i) => {
                if (i === idx) return score + 1;
                return score;
            });
        });
    });

    const resetScores = () => {
        setScores(new Array(players).fill(0));
    }

    return (
        <>
            <ul>
                {scores.map((score, idx) => {
                    return (
                        <li key={idx}>
                            Player{idx + 1}: {score} 
                            <button onClick={() => increasePlayerScore(idx)} >+1</button>
                            {score >= target && "WINNER!"}
                        </li>
                    )}
                )}
            </ul>
            <button onClick={() => resetScores()}>Reset</button>
        </>
    );
}

// shoppingCart.map((item) => {
//     if (item.id === 3) {
//         return { ...item, price: 10.99 };
//     } else {
//         return item;
//     }
// });

