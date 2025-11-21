import { useContext } from "react";
import { QuestionsContext } from "../store/store";

function FinishScreen() {
    let { points, allPossiblePoints, dispatch } = useContext(QuestionsContext);
    const percentageOfScore = Math.ceil((points / allPossiblePoints) * 100);

    function handleRestart() {
        dispatch({ type: "reset" });
    }

    return (
        <div className="finish">
            <p>
                Your scores : <strong>{points}</strong> / {allPossiblePoints} (
                {percentageOfScore} %)
            </p>
            <p>
                {percentageOfScore < 30 &&
                    `You completed the test, but there’s significant potential for improvement. Don’t get discouraged—review the material and try again. Growth comes with practice.`}
                {30 <= percentageOfScore &&
                    percentageOfScore <= 70 &&
                    `Good effort ! You showed a solid understanding of the content, though there’s still room for improvement. Keep practicing and you’ll continue to get better.`}
                {percentageOfScore >= 70 &&
                    `Outstanding job ! You performed exceptionally well and demonstrated a strong understanding of the material. Your hard work clearly paid off keep up this impressive level of performance`}
            </p>
            <button
                onClick={handleRestart}
                className="btn btn-restart"
            >
                Restart the Quiz
            </button>
        </div>
    );
}

export default FinishScreen;
