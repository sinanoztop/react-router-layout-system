import { Route } from "react-router-dom";
import AdminLayout from "../layouts/AdminLayout";
import Dashboard from "../pages/admin/Dashboard";

function AdminRoutes() {
  return (
    <Route path="/system" element={<AdminLayout />}>
      <Route path="dashboard" element={<Dashboard />}></Route>
    </Route>
  );
}

export default AdminRoutes;
