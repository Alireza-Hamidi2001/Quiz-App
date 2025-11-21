import { useContext } from "react";
import { QuestionsContext } from "../store/store";

function Question() {
    let { questions, index, answer, dispatch } = useContext(QuestionsContext);
    const curQuestion = questions.questions[index];
    const hasAnswered = answer !== null;

    function handleAnswerClick(option, index) {
        // const selectedAnswerId = curQuestion.options.indexOf(option);
        // console.log(selectedAnswerId === curQuestion.correctOption);
        // console.log(index);
        dispatch({
            type: "answer",
            payload: index,
            // payload: selectedAnswerId,
        });
    }

    return (
        <>
            {curQuestion.options.map((option, index) => (
                <button
                    key={option}
                    disabled={hasAnswered}
                    onClick={() => handleAnswerClick(option, index)}
                    className={`btn btn-option ${
                        index === answer && "answer"
                    } ${
                        answer !== null
                            ? index === curQuestion.correctOption
                                ? "correct"
                                : "wrong"
                            : ""
                    } `}
                >
                    {option}
                </button>
            ))}
        </>
    );
}

export default Question;
