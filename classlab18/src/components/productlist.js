
import "../App.css"

import Mango from '../images/mango.png'
import Kiwi from '../images/kiwi.png'
import Pineapple from '../images/pineapple.png'

// Create a list of products with metadata
const products = [
    {id:1, name:"Mango", price:1, was: 2.5, image: Mango},
    {id:2, name:"Kiwi", price:1.5, was: 2.8, image: Kiwi},
    {id:3, name:"Pineapple", price:3, was: 5.0, image: Pineapple}
]

const Productlist = ({addToCart})=>{
    return(
        <>
            <h2 className='producttitle'>Products</h2>
            <section className='cardcontainer'>
                {
                    products.map((product)=>{
                        return(
                        <div key={product.id} className='card'>
                            <img src={product.image} alt={product.name} />
                            <p className='productname'>{product.name}
                                <s>${product.was}/lb</s>
                                <span>${product.price}</span> / lb
                            </p>
                            <button className='btn_addcard' onClick={() => addToCart(product)}>
                                Add to cart
                            </button>
                        </div>
                        )
                    })
                }
            </section>
        </>
    )
}

export default Productlist
