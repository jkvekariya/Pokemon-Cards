// import Pokemon from "./Pokemon";
import  BioProvider  from "./contextApi/Contextapi";
import Home from "./contextApi/Home";

const App = () => {
  return (
    <>
      {/* <Pokemon /> */}
      <BioProvider>
        <Home />
      </BioProvider>
    </>
  );
};

export default App;
