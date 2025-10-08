import {Outlet} from "react-router";

import {Header} from "../components/Header";

export const MainLayout = () => {
  return (
    <div className="bg-gray-50">
      <Header />
      <Outlet />
    </div>
  );
};
