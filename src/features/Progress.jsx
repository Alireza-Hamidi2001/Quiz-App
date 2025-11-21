import { useContext } from "react";
import { QuestionsContext } from "../store/store";

function Progress() {
    const { questions, index, points, answer, allPossiblePoints } =
        useContext(QuestionsContext);
    return (
        <div className="progress">
            <progress
                value={index + Number(answer !== null)}
                max={15}
            >
                70%
            </progress>
            <p>
                Question <strong>{index + 1}</strong> /{" "}
                {questions.questions.length}{" "}
            </p>
            <p>
                {points} / {allPossiblePoints}
            </p>
        </div>
    );
}

export default Progress;
