import { useContext, useEffect } from "react";
import { QuestionsContext } from "../store/store";
import { GrPowerReset } from "react-icons/gr";
import { RiTimerLine } from "react-icons/ri";

function BtnController() {
    let { questions, index, answer, dispatch, secondsRemaining } =
        useContext(QuestionsContext);

    let sec = secondsRemaining % 60;
    let min = Math.floor(secondsRemaining / 60);
    min < 10 && (min = `0${min}`);
    sec < 10 && (sec = `0${sec}`);

    function handleResetQuestion() {
        dispatch({ type: "reset" });
    }

    function handleNextQuestion() {
        if (index < questions.questions.length - 1) dispatch({ type: "next" });
        if (index === questions.questions.length - 1)
            dispatch({ type: "finish" });
    }

    useEffect(
        function () {
            const id = setInterval(() => {
                dispatch({ type: "tick" });
            }, 1000);
            return () => clearInterval(id);
        },
        [dispatch],
    );
    return (
        <div className="btn-container">
            <button
                onClick={handleResetQuestion}
                className="btn btn-reset"
            >
                <GrPowerReset />
                Reset
            </button>

            <div className="btn_timer">
                <RiTimerLine className="icons_timer" />
                <p
                    className={`timer ${secondsRemaining < 30 && "timeUp"}`}
                >{`${min} : ${sec}`}</p>
            </div>
            <>
                {answer !== null && (
                    <button
                        onClick={handleNextQuestion}
                        className="btn btn-next"
                    >
                        Next &#8594;
                    </button>
                )}
            </>
        </div>
    );
}

export default BtnController;
