import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { gamePageRoutes } from "./routeConfig";
import { useApplicationStore } from "./useApplicationStore";

export const RouterSync = () => {
  const gamePage = useApplicationStore((state) => state.gamePage);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const targetRoute = gamePageRoutes[gamePage];

    if (location.pathname !== targetRoute) {
      navigate(targetRoute, { replace: true });
    }
  }, [gamePage, location.pathname, navigate]);

  return null;
};
