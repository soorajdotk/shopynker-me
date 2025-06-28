import "./App.css";
import { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import PublicLayout from "./layouts/PublicLayout";

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<PublicLayout />}>
          <Route
            index
            element={<div className="bg-red-600">Home</div>}
          />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
