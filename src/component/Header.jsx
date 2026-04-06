import "../style/header.css"
import { Link } from "react-router-dom"
export default function Header() {

      return (
            <>

                  <div className="maindiv">
                        <div className="Logo">
                              {/* <a>E-Commerce</a>     */}
                              <img className="img1" src="https://i.etsystatic.com/42711511/r/il/f2cf35/6306876105/il_1080xN.6306876105_565k.jpg" alt=""></img>
                        </div>
                        <div className="search">

                              <Link to="/"><label htmlFor="Search" className="product" >Product</label></Link>
                              <input className="serch-section" type="text" id="Search" placeholder="Search Products....." /><span>🔍</span>
                              <Link to="/Cart"><label className="cart"> Shopping Cart</label><span>🛒</span></Link>
                              <Link to="/Login"><button className="loginbtn"> <span>👤</span>Login</button></Link>
                        </div>

                  </div>
            </>
      )
}