//step select all prodeucts
//log all products

const main = document.querySelector('#main');
const h2 = main.firstElementChild;
const section = h2.nextElementSibling;
const div = section.firstElementChild;
const products = div.children;


// console.log (div.children);
// console.log(products);


//geting cart 
const cart = main
.firstElementChild
.nextElementSibling
.nextElementSibling;


console.log(cart);


const productArray = Array.from(products);
console.log(productArray);

productArray.forEach((p) => {
    p.addEventListener('click', () =>{
        const h5 = document.createElement('h5');
        h5.innerText = p.firstElementChild.firstElementChild.innt;

    cart.appendChild(h5);
    })


})
