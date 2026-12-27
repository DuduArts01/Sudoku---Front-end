/* Routes */
import { HashRouter, Routes, Route} from "react-router-dom";

// Pages
import Home from "./pages/home";
import EasySudoku from "./pages/easy_sudoku";
import MediumSudoku from "./pages/medium_sudoku";
import HardSudoku from "./pages/hard_sudoku";

function App() {
  return (
    <HashRouter>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/easy-sudoku" element={<EasySudoku />} />
              <Route path="/medium-sudoku" element={<MediumSudoku />} />
              <Route path="/hard-sudoku" element={<HardSudoku />} />
            </Routes>
      </HashRouter>
  )
}

export default App
