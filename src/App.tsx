import { Route, Switch } from "wouter";
import VideoTemplate from "./components/video/VideoTemplate";

function App() {
  return (
    <Switch>
      <Route path="/">
        <VideoTemplate />
      </Route>
      <Route>
        <div className="w-full h-screen flex items-center justify-center bg-black text-white font-mono">
          404 Not Found
        </div>
      </Route>
    </Switch>
  );
}

export default App;