// src/router.js
import { useLocation, useNavigate, NavLink } from "react-router-dom";

/* Tournament sub-pages */
export const TourneyPage = {
  Players: "players",
  Scores: "scores",
  Crosstable: "crosstable",
  Setup: "setup",
  Status: "status",
  Round: (round) => `round/${round}`,
};

/* Top-level routes */
export const RoutesMap = {
  Index: "/",
  TournamentList: "/tourneys",
  Tournament: (id, subPage = "") =>
    subPage ? `/tourneys/${id}/${subPage}` : `/tourneys/${id}`,
  PlayerList: "/players",
  Player: (id) => `/players/${id}`,
  TimeCalculator: "/timecalc",
  Options: "/options",
  NotFound: "*",
};

/* Hook to get current URL */
export function useUrl() {
  const location = useLocation();
  return location.pathname;
}

/* Custom Link component (optional) */
export function Link({ to, children, onClick, ...props }) {
  const navigate = useNavigate();
  const currentPath = useUrl();
  const href = typeof to === "string" ? to : to;

  return (
    <a
      href={href}
      aria-current={href === currentPath ? "page" : undefined}
      onClick={(e) => {
        if (onClick) onClick(e);
        if (!e.defaultPrevented) {
          e.preventDefault();
          navigate(href);
        }
      }}
      {...props}
    >
      {children}
    </a>
  );
}

/* Easier alternative: just use NavLink */
export const SmartLink = ({ to, children }) => (
  <NavLink
    to={to}
    className={({ isActive }) => (isActive ? "active" : undefined)}
  >
    {children}
  </NavLink>
);
