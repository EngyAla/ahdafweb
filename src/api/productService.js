import axios from "axios";

const API_URL = 'https://wooden.ahdafweb.com/public/api/products/latest-items';

export const getProducts = async () =>{
    try{
        const response = await axios.get(API_URL);
        return response.data.data
    } catch(err){
        console.log("Error: fetching products", err);
        throw err
    }
};