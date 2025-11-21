import Header from "../ui/Header";
import Footer from "../ui/Footer";
import { QuestionProvider } from "../store/store";
import AppContent from "./AppContent";

function App() {
    return (
        <QuestionProvider>
            <Header />
            <AppContent />
            <Footer />
        </QuestionProvider>
    );
}

export default App;
