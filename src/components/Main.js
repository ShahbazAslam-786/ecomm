import { addToCart, removeFromCart, emptyCart } from '../redux/action';
import { useDispatch } from 'react-redux';
import { productList } from '../redux/productAction';
import { useSelector } from 'react-redux';
import { useEffect } from 'react';

function Main() {

    const dispatch = useDispatch()
    const data = useSelector((state) => state.productData)
    console.warn("data in main component from saga", data)
    useEffect(() => {
        dispatch(productList())
    }, [])
    return (
        <div>
            <div>
            
                <button onClick={() => dispatch(emptyCart())}>EMPTY Cart</button>
            </div>
            <div className='product-container'>

                {
                    data.map((item) => <div key={item.id} className='product-item'>
                        <img src={item.photo} alt="" width={"50px"} height={"50px"} />
                        <div>Name: {item.name}</div>
                        <div>Id: {item.id}</div>
                        <div>Email: {item.email}</div>
                        <div>Phone: {item.phone}</div>
                        <div>Password: {item.password}</div>
                        <div>Network: {item.network}</div>
                        <div>
                            <button onClick={() => dispatch(addToCart(item))}>Add To Cart</button>
                            <button onClick={() => dispatch(removeFromCart(item.id))}>Remove To Cart</button>
                        </div>

                    </div>
                    )
                }
            </div>
        </div>
    );
}

export default Main;
