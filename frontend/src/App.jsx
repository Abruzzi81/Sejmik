import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import SejmPage from "./pages/SejmPage";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<Layout />}>
                    <Route path="/" element={<SejmPage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;