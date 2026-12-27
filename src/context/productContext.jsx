import { Children, createContext, useContext, useEffect, useState } from "react";

const productContext = createContext();

const getInitial = () => {
  const productLocal = localStorage.getItem("products") || null;
  return productLocal ? JSON.parse(productLocal) : null;
};

export const ProductProvider = ({children}) => {
  const [products, setProducts] = useState(getInitial);

  useEffect(() => {
    products
      ? localStorage.setItem("products", JSON.stringify(products))
      : localStorage.removeItem("products");
  }, [products]);

  return(
    <productContext.Provider value={{products, setProducts}}>
        {children}
    </productContext.Provider>
  )
};


export const useProduct = () =>{
    return useContext(productContext)
}