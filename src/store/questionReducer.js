export const initialState = {
    questions: [],
    status: "loading", // loading , error , ready , active , finished
    index: 0,
    answer: null,
    points: 0,
    allPossiblePoints: 0,
    secondsRemaining: 300,
};
// console.log(initialState);

export default function reducer(state, action) {
    switch (action.type) {
        case "loading":
            return { ...state, status: "loading" };
        case "dataReceived":
            return {
                ...state,
                questions: action.payload,
                status: "ready",
                allPossiblePoints: action.payload.questions.reduce(
                    (acc, cur) => (acc += cur.points),
                    0,
                ),
            };
        case "dataFailed":
            return { ...state, status: "error" };
        case "start":
            return { ...state, status: "active" };
        case "next":
            return { ...state, index: state.index + 1, answer: null };
        case "reset":
            return {
                ...state,
                status: "ready",
                index: 0,
                answer: null,
                points: 0,
                secondsRemaining: 300,
            };
        case "finish":
            return { ...state, status: "finish" };
        case "answer": {
            const question = state.questions.questions[state.index];
            // console.log(question.correctOption);

            return {
                ...state,
                answer: action.payload,
                points:
                    action.payload === question.correctOption
                        ? state.points + question.points
                        : state.points,
            };
        }
        case "tick":
            return {
                ...state,
                secondsRemaining: state.secondsRemaining - 1,
                status: state.secondsRemaining === 0 ? "finish" : state.status,
            };
        default:
            throw new Error("Action unknown");
    }
}
