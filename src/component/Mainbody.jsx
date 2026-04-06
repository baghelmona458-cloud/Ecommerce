import { useEffect, useState } from "react"
import "../style/mainbody.css"
import { useNavigate } from "react-router-dom";


export default function Mainbody() {
      const [products, setProducts] = useState([]);
      const router = useNavigate()

      const token = localStorage.getItem("accessToken")
      const fetching = async () => {
            const response = await fetch('https://dummyjson.com/products');
            const data = await response.json();
            setProducts(data.products);
            console.log(data);
      }
      useEffect(() => {
            if (!token) {
                  router("/Login");
            }
            fetching()
      }, [])
      return (
            <>
                  <div className="mainSection">
                        <div className="mainSectionContent">
                              {token && (products.map((item) => (
                                    <div className="innerDiv">
                                          {/* <p>{item.availabilityStatus}</p> */}
                                          <p>{item.brand}</p>
                                          <img src={item.thumbnail} alt="image" />
                                          {/* <p>{item.category}</p> */}
                                          {/* <p>{item.description}</p> */}
                                          <button>ADD TO CART</button>
                                    </div>
                              ))) }
                        </div>
                  </div>
            </>
      )
}