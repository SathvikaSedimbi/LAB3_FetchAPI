import React, {useState , useEffect} from "react";
import apiTracker from "../apiTracker";
import SkeletonLoad from "./SkeletonLoad";
import ProductList from "./ProductList";

export default function Container(){

    const trackInfo = apiTracker();
    
    function ProductContainer(){
        const [products, setProducts] = useState(null);
        const [meta , setMeta] = useState(null);
        const [loading , setLoading] = useState(true);

        useEffect(() => {
            async function fetchProducts(){

                setMeta(trackInfo());
                

                try{
                    
                    const response = await fetch("https://dummyjson.com/products");
                    const data = await response.json();

                    console.log("Fetched data:", data);
                    setProducts(data.products);
                }catch(error){
                    console.error("Error in fetching the data" ,error);
                }finally{
                    setLoading(false);
                }    

            }

            fetchProducts();
        },[]);

        return(
            <div className="container">
                <h2 className="title">Product's List</h2>

                {meta && (
                    <p className="meta-info">
                        Fetch Attempts : {meta.attempts} | Last Fetch Time : {meta.lastTimeStamp}
                    </p>
                )}

                {loading ? (
                    <SkeletonLoad /> 
                ) : products ? (
                    <ProductList products={products}/> 
                ) : (
                    <p>No products found</p>
                )}
            </div>
        );

        
    }
    
    return <ProductContainer />;
}