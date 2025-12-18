import { Route } from "react-router-dom";
import AppLayout from "../layouts/AppLayout";
import Home from "../pages/app/Home";

function AppRoutes() {
  return (
    <Route element={<AppLayout />}>
      <Route path="/" element={<Home />}></Route>
    </Route>
  );
}

export default AppRoutes;
