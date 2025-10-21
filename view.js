
class View {
#searchInput = document.querySelector('#search-input');
    render(data) {
        const markup = this.generateMarkup(data);
        const parentElement = document.querySelector('#product-list');
        parentElement.innerHTML = '';
        parentElement.insertAdjacentHTML('afterbegin', markup);

    }
    renderProductsList(products) {
        const parentElement = document.querySelector('#product-list');
        parentElement.innerHTML = '';
        if (!products || products.length === 0) {
            parentElement.insertAdjacentHTML('afterbegin', '<li class="product-table__item">No products found.</li>');
            return;
        }
        products.forEach(product => {
            const markup = this.generateMarkup(product);
            parentElement.insertAdjacentHTML('beforeend', markup);
        });
    }

    adBtnHandler(cb){
        const mainBtns = document.querySelectorAll(".main__btn");
        mainBtns.forEach(btn => {
            btn.addEventListener("click", (e) => {
               const action = e.target.dataset.action;
               mainBtns.forEach(otherBtn=>{
                if(otherBtn !== btn){
                    otherBtn.classList.remove("btn-selected");
                }
               });
               btn.classList.add("btn-selected");
               cb(action);
            });
        });
    }   
  
    generateMarkup(product) {
        return `<li class="product-table__item">
                        <h3 class="table-item"> ${product.name}</h3>
                        <h3>${product.price} </h3>
                        <h3>${product.stock}</h3>
                    </li>`;

    }
    
    searchHandler(cb){
        
        // Ensure the search input exists before attaching the listener
        if (!this.#searchInput) return;
        this.#searchInput.addEventListener('input', (e) => {
            const value = e.target.value;
            console.log('value',value);
            if (value === '')return;
            cb(value);
        });
    }


}

export default new View();