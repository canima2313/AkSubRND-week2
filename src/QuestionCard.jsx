import { useState } from "react";
import './QuestionCard.css';

function Card({cardObj, QuestionNumber}) {
    console.log(cardObj, QuestionNumber)
    const [isFlipped, setisFlipped] = useState('false');
    const handleClick = () => {
    setisFlipped(!isFlipped);
    }
    return(
    <div className="card" onClick={handleClick}>
    {!isFlipped && (
        <>
        <div className="ans">
            <div className="card-top">
            <p>Answer : </p>
            <p className={`${cardObj.difficulty}`}>{cardObj.difficulty}</p>
            </div>
            <h3>{cardObj.question}</h3>
            <p>
            {cardObj.answer}
            </p>
        </div>
        </>
    )}
    {isFlipped && (
        <>
        <p>Question {QuestionNumber}</p>
        <h3>{cardObj.question}</h3>
        <p className={`${cardObj.difficulty}`}>{cardObj.difficulty}</p>
        </>
    )}
    </div>
    )
}

export default Card;