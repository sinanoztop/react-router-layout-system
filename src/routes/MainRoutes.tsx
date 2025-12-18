import { BrowserRouter, Routes } from "react-router-dom";
import AppRoutes from "./AppRoutes";
import AdminRoutes from "./AdminRoutes";
function MainRoutes() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {AppRoutes()}
          {AdminRoutes()}
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default MainRoutes;
