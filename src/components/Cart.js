import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

function Cart() {
    const cartData = useSelector((state) => state.cartData)
    let amount = cartData.length && cartData.map(item => item.price).reduce((prev, next) => prev + next)
    console.warn(amount)
    return (
        <div>
            <Link to='/'>productList</Link>
            <h1>Cart Page</h1>
            <div className='cart-page-container'>
                <table>
                    <tr>
                        <td>Id</td>
                        <td>Name</td>
                        <td>Phone</td>
                        <td>Email</td>
                        <td>Password</td>
                    </tr>
                    {
                        cartData.map((item) =>
                            <tr key={item.id}>

                                <td>{item.id}</td>
                                <td>{item.name}</td>
                                <td>{item.phone}</td>
                                <td>{item.email}</td>
                                <td>{item.password}</td>
                            </tr>
                        )
                    }
                </table>
                <div className='price-detail'>
                    <div className='adjust-price'><span>Amount</span><span>{amount}</span></div>
                    <div className='adjust-price'><span>Discount</span><span>{amount/10}</span></div>
                    <div className='adjust-price'><span>Tax</span><span>5</span></div>
                    <div className='adjust-price'><span>Total</span><span>{amount-(amount/10)}</span></div>

                </div>
            </div>
        </div>
    );
}

export default Cart;
