import { BrowserRouter, Routes, Route } from "react-router-dom";
import { RoutesMap } from "./router.jsx";

import Splash from "./pages/Splash.jsx";
import TournamentList from "./pages/TournamentList.jsx";
import Tournament from "./pages/Tournament.jsx";
import Players from "./pages/Players.jsx";
import TimeCalculator from "./pages/TimeCalculator.jsx";
import Options from "./pages/Options.jsx";
import NotFound from "./pages/NotFound.jsx";
import AddPlayer from "./player/AddPlayer.jsx";




export default function App() {
  return (
    <BrowserRouter>
      <main className="app__main">
        <Routes>
          <Route path={RoutesMap.Index} element={<Splash />} />
          <Route path={RoutesMap.TournamentList} element={<TournamentList />} />
          <Route path="/tourneys/:id/:subPage?" element={<Tournament />} />
          <Route path={RoutesMap.PlayerList} element={<Players />} />
          <Route path="/players/:id" element={<Players />} />
          <Route path={RoutesMap.TimeCalculator} element={<TimeCalculator />} />
          <Route path={RoutesMap.Options} element={<Options />} />
          <Route path={RoutesMap.NotFound} element={<NotFound />} />
          <Route path="/players/new" element={<AddPlayer />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
