import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import Login from "./Login";

export default function App() {
  return (
    <BrowserRouter>
      <ul>
        <li>
          <Link to={"/"}>Home</Link>
        </li>
        <li>
          <Link to={"/login"}>Login</Link>
        </li>
      </ul>

      <Routes>
        <Route
          path="/"
          element={<h1>Homepage</h1>}
        />

        <Route
          path="/login"
          element={<Login />}
        />
      </Routes>
    </BrowserRouter>
  );
}
