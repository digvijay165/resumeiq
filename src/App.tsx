import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Analyze from "./pages/Analyze";
import Report from "./pages/Report";
import Dashboard from "./pages/Dashboard";
import Method from "./pages/Method";
import Builder from "./pages/Builder";

function NotFound() {
  return (
    <div className="container page narrow center">
      <h1 className="page-title">Page not found</h1>
      <Link to="/" className="btn btn-primary">Go home</Link>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="analyze" element={<Analyze />} />
          <Route path="builder" element={<Builder />} />
          <Route path="report/:id" element={<Report />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="method" element={<Method />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
