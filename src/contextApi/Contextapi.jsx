import { createContext, useContext } from "react";

//! 1st step
export const BioContext = createContext();

//! 2nd step

const BioProvider = ({children}) => {

    const Myname = "jay vekariya"
    const Myage = "21"
    console.log(children);

    return(
        <BioContext.Provider value={{Myname: Myname, Myage: Myage}}>
            {children}
        </BioContext.Provider>
    )
}

export default BioProvider;

export const useBioContext = () => {
    const context = useContext(BioContext);
    return context;
}

