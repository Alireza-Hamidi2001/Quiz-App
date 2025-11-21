import { PacmanLoader } from "react-spinners";

export default function Loader() {
    return (
        <div className="loader">
            <PacmanLoader
                color="#eee"
                speedMultiplier={2}
            />
        </div>
    );
}
