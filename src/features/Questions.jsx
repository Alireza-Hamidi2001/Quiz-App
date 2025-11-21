import { useContext } from "react";
import { QuestionsContext } from "../store/store";
import Progress from "./Progress";
import Question from "./Question";
import BtnController from "./BtnController";

function Questions() {
    let { questions, index } = useContext(QuestionsContext);
    const curQuestion = questions.questions[index];

    return (
        <div className="question">
            <Progress />
            <h4>{curQuestion.question}</h4>
            <Question />
            <BtnController />
        </div>
    );
}

export default Questions;
