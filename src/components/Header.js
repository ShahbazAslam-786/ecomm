import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { searchProduct } from "../redux/productAction";

const Header = () => {
    const result = useSelector((state) => state.cartData)
    const dispatch = useDispatch()
    console.warn("redux data in header", result)
    return (
        <div className="header">
            <Link to='/'>
                <h1 className="logo">Qaisar Miraj Law & Tax Consultant</h1>
            </Link>
            <div className="search-box">
                <input type="text" onChange={(event) => dispatch(searchProduct(event, ))} placeholder="Search-Product" />
            </div>
            <Link to="/Cart">
                <div className="cart-div">
                    <span>{result.length}</span>
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlEn20oE6k5Q8Cv4KuF4FZtVYIFBpQCk2fjQ&s"
                        alt="addtocart" />
                </div>
            </Link>
        </div>
    )
}

export default Header;