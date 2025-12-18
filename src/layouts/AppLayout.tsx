import { Outlet } from "react-router-dom";

function AppLayout() {
  return (
    <>
      <header>App header section</header>
      <Outlet />
      <footer>App footer section</footer>
    </>
  );
}

export default AppLayout;
