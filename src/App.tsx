import { Route, Switch } from "wouter";
import Home from "./pages/Home";
import Gallery from "./pages/Gallery";
import Background from "./components/Background";

function App() {
  return (
    <>
      <Background />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/gallery" component={Gallery} />
        <Route>
          <div className="w-full h-screen flex items-center justify-center font-display text-4xl text-[#c9a96e]">
            404 Not Found
          </div>
        </Route>
      </Switch>
    </>
  );
}

export default App;