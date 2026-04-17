import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { GamePage } from "./GameTypes";
import { gamePageRoutes } from "./routeConfig";
import { useApplicationStore } from "./useApplicationStore";

const routeToGamePage = new Map<string, GamePage>(
  Object.entries(gamePageRoutes).map(([gamePage, route]) => [
    route,
    Number(gamePage) as GamePage,
  ]),
);

export const RouterSync = () => {
  const gamePage = useApplicationStore((state) => state.gamePage);
  const setGamePage = useApplicationStore((state) => state.setGamePage);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const targetRoute = gamePageRoutes[gamePage];

    if (location.pathname !== targetRoute) {
      navigate(targetRoute, { replace: true });
    }
  }, [gamePage, location.pathname, navigate]);

  useEffect(() => {
    const matchedGamePage = routeToGamePage.get(location.pathname);

    if (matchedGamePage !== undefined && matchedGamePage !== gamePage) {
      setGamePage(matchedGamePage);
    }
  }, [gamePage, location.pathname, setGamePage]);

  return null;
};
