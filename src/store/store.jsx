/* eslint-disable react-refresh/only-export-components */

import { createContext, useReducer } from "react";
import reducer, { initialState } from "./questionReducer";

export const QuestionsContext = createContext();

export function QuestionProvider({ children }) {
    const [
        {
            questions,
            status,
            index,
            points,
            answer,
            allPossiblePoints,
            secondsRemaining,
        },
        dispatch,
    ] = useReducer(reducer, initialState);

    return (
        <QuestionsContext.Provider
            value={{
                questions,
                status,
                index,
                points,
                answer,
                allPossiblePoints,
                secondsRemaining,
                dispatch,
            }}
        >
            {children}
        </QuestionsContext.Provider>
    );
}
