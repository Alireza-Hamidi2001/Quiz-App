import { useContext } from "react";
import { QuestionsContext } from "../store/store";
import { SiHey } from "react-icons/si";

function StartScreen() {
    const { questions, dispatch } = useContext(QuestionsContext);
    return (
        <div className="start-screen">
            <SiHey className="icons_hello" />
            <h1>Welcome to the React Quiz</h1>
            <h3>
                Test your React knowledge with {questions.questions.length}{" "}
                quick multiple-choice questions. Good luck and enjoy!
            </h3>
            <button
                onClick={() => dispatch({ type: "start" })}
                className="start-screen_button"
            >
                Jump in
            </button>
            <span className="bubble bubble_start-one"></span>
            <span className="bubble bubble_start-two"></span>
        </div>
    );
}

export default StartScreen;
