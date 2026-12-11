import { useBioContext } from "./Contextapi";

const Home = () => {

    const { Myname, Myage } = useBioContext();
  return (
   <>
        <h1>Hello! Context API my name is {Myname} and i am {Myage} years old.</h1>
   </>
  )
}

export default Home