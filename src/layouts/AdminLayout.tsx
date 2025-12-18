import { Outlet } from "react-router-dom";

function AdminLayout() {
  return (
    <>
      <header>Admin header section</header>
      <Outlet />
      <footer>Admin footer section</footer>
    </>
  );
}

export default AdminLayout;
