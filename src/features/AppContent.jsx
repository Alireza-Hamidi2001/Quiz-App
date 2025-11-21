// AppContent.jsx
import { useContext, useEffect } from "react";
import Main from "./Main";
import Loader from "../ui/Loader";
import Error from "../ui/Error";
import StartScreen from "./StartScreen";
import { QuestionsContext } from "../store/store";
import Questions from "./Questions";
import FinishScreen from "./FinishScreen";

const QUESTION_URL = `https://quiz-api-orcin.vercel.app/api/menu`;

export default function AppContent() {
    const { status, dispatch } = useContext(QuestionsContext);

    useEffect(() => {
        async function fetchData() {
            try {
                const res = await fetch(QUESTION_URL);
                const data = await res.json();
                dispatch({ type: "dataReceived", payload: data });
            } catch (err) {
                dispatch({ type: "dataFailed" });
                console.error(err);
            }
        }
        fetchData();
    }, [dispatch]);

    return (
        <div className="app">
            <Main>
                {status === "loading" && <Loader />}
                {status === "error" && <Error />}
                {status === "ready" && <StartScreen />}
                {status === "active" && <Questions />}
                {status === "finish" && <FinishScreen />}
            </Main>
        </div>
    );
}
