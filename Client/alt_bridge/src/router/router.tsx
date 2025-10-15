import { Wrapper } from "../layouts/Wrapper/Wrapper";
import { HomePage } from "../layouts/HomePage/HomePage";
import { Lobby } from "../layouts/Lobby/Lobby";
import { AuthReg } from "../layouts/AuthReg/AuthReg";
import { PlayField } from "../layouts/PlayField/PlayField";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";

const getRouters = () => [
  {
    path: "/",
    element: <Wrapper />,
    children: [
      { path: "", element: <HomePage /> },
      { path: "play", element: <Lobby /> },
      { path: "authorization", element: <AuthReg /> },
      { path: "rules", element: null },
      { path: "gameplay", element: <PlayField /> },
      { path: "profile", element: null },
      { path: "registration", element: null },
    ],
  },
  {
    path: "*",
    element: <Navigate replace to="/" />,
  },
];

const RoutesComponent = () => {
  const router = createBrowserRouter(getRouters());

  return <RouterProvider router={router} />;
};
export default RoutesComponent;
