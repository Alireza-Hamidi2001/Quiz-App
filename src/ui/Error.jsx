import { BiSolidErrorCircle } from "react-icons/bi";

function Error() {
    return (
        <div className="error">
            <p className="error_mainReason">
                <BiSolidErrorCircle className="icons_error" />
                There was an error fecthing questions.
            </p>
            <p className="error_details">
                An issue occurred while trying to retrieve the list of
                questions. Please check your internet connection and try again
                in a few moments. If the problem persists, the server may be
                experiencing issues or the data may not have loaded correctly.
            </p>
            <span className="bubble bubble_error-one"></span>
            <span className="bubble bubble_error-two"></span>
        </div>
    );
}

export default Error;
