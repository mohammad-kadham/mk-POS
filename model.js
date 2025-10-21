const URL = 'http://localhost:3000/api/product/4';
export const state = {
    product: {},
    products: [],
    sales: {},
    cart: [],
    total: 0,
    quantity: 0,
    currentPage: 'products'
};
// export const load = async function () {
//     try {
//         const response = await fetch(URL);
//         // if (!response.ok) {
//         //   throw new Error(`HTTP error! status: ${response.status}`);
//         // }
//         const data = await response.json();
//         console.log(data);
//         state.product = data;
//         return data;
//     } catch (err) {
//         console.error('Failed to load data', err);
//         throw err;
//     }
// }

export const loadbyName = async function (name) {
    try {
        const response = await fetch(`http://localhost:3000/api/products?name=${name}`);
        const data = await response.json();
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        console.log(data);
        if (!Array.isArray(data)) {
            state.products = [{name:"No products found", price:"-", stock:"-"}];
        } else{

            state.products = data;
        }
        
        return data; 
    } catch (err) {
       
          
        console.error('Failed to load data by name', err);
        // throw err;
    }
}
export const setCurrentPage= function(currentPage){
    state.currentPage=currentPage;
};

