
// import React, { useEffect, useState } from "react";
// import { useTheme } from "../contexts/ThemeContext";
// import ProductCard from "../components/ProductCard";
// import "../styles/Home.css";

// export default function Home() {
//   const { themeName } = useTheme();
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedProduct, setSelectedProduct] = useState(null);

//   // useEffect(() => {
//   //   fetch("https://fakestoreapi.com/products")
//   //     .then((res) => res.json())
//   //     .then((data) => setProducts(Array.isArray(data) ? data : []))
//   //     .catch(() => alert("Failed to load products"))
//   //     .finally(() => setLoading(false));
//   // }, []);
//   // Inside your Home component:

// useEffect(() => {
//   fetch("https://fakestoreapi.com/products")
//     .then((res) => res.json())
//     .then((data) => {
//       const productsArray = Array.isArray(data) ? data : [];
//       setProducts(productsArray);
//       if (productsArray.length > 0) {
//         setSelectedProduct(productsArray[0]); // select first product by default
//       }
//     })
//     .catch(() => alert("Failed to load products"))
//     .finally(() => setLoading(false));
// }, []);


//   return (
//     <main className={`page-content page-${themeName}`} tabIndex={-1}>
//       <h1 className="title">Welcome to Hipster Shop</h1>
//       <p className="description">
//         Discover a selection of quality products handpicked for your style and convenience.
//       </p>
//       <button
//         className="shop-button"
//         onClick={() => alert("Button clicked!")}
//         type="button"
//       >
//         Shop Now
//       </button>

//       {loading ? (
//         <p>Loading products...</p>
//       ) : themeName === "theme2" ? (
//         // --- Theme 2 Sidebar Interactive Layout ---
//         <div className="sidebar-layout">
//           <nav className="sidebar" aria-label="Products Sidebar">
//             <ul>
//               {products.map((product) => (
//                 <li
//                   key={product.id}
//                   tabIndex={0}
//                   onClick={() => setSelectedProduct(product)}
//                   onKeyDown={(e) => {
//                     if (e.key === "Enter" || e.key === " ") setSelectedProduct(product);
//                   }}
//                   style={{
//                     cursor: "pointer",
//                     fontWeight: selectedProduct?.id === product.id ? "bold" : "normal",
//                     backgroundColor: selectedProduct?.id === product.id ? "var(--button-bg)" : "transparent",
//                     color: selectedProduct?.id === product.id ? "var(--button-text)" : "var(--text)",
//                     padding: "8px 12px",
//                     borderRadius: "6px",
//                   }}
//                   aria-selected={selectedProduct?.id === product.id}
//                 >
//                   {product.title}
//                 </li>
//               ))}
//             </ul>
//           </nav>
//           {/* <section className="sidebar-content" aria-live="polite">
//             {selectedProduct ? (
//               <div className="product-details-container">
//                 <h2>{selectedProduct.title}</h2>
//                 <img
//                   src={selectedProduct.image}
//                   alt={selectedProduct.title}
//                   className="selected-product-image"
//                 />
//                 <p>{selectedProduct.description}</p>
//                 <p className="product-price">
//                   <strong>Price: </strong>${selectedProduct.price.toFixed(2)}
//                 </p>
//               </div>
//             ) : (
//               <p>Select a product from sidebar</p>
//             )}
//           </section> */}
//           <section className="sidebar-content" aria-live="polite">
//   {selectedProduct ? (
//     <div className="product-details-container">
//       <h2>{selectedProduct.title}</h2>
//       <img
//         src={selectedProduct.image}
//         alt={selectedProduct.title}
//         className="selected-product-image"
//       />
//       <p>{selectedProduct.description}</p>
//       <p className="product-price">
//         <strong>Price: </strong>${selectedProduct.price.toFixed(2)}
//       </p>
//     </div>
//   ) : (
//     // This block will never show with above useEffect change
//     <p>Select a product from sidebar</p>
//   )}
// </section>

//         </div>
//       ) : themeName === "theme3" ? (
//         // --- Theme 3: Colorful "hero image" card grid with buttons ---
//         <div className="grid-layout" role="list">
//           {products.map((product, idx) => (
//             <div
//               key={product.id}
//               className="product-card product-card--theme3 fade-appear"
//               style={{ "--card-idx": idx }}
//               tabIndex={0}
//             >
//               {/* --- Image covers card, Wishlist btn in top right --- */}
//               <div className="product-card-image-wrapper">
//                 <img
//                   src={product.image}
//                   alt={product.title}
//                   className="product-card-image"
//                 />
//                 <button className="wishlist-btn" title="Add to wishlist">
//                   ♥
//                 </button>
//               </div>
//               <div className="product-card-content">
//                 <h3 className="product-title">{product.title}</h3>
//                 <p className="product-description">{product.description}</p>
//                 <div className="product-footer">
//                   <div className="product-price">${product.price.toFixed(2)}</div>
//                   <button className="add-to-cart-btn">Add to Cart</button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       ) : (
//         // --- Theme 1: Minimalist compact row card style ---
//         <div className="row-layout-minimal">
//           {products.map((product, idx) => (
//             <div
//               key={product.id}
//               className="minimal-product-card"
//               style={{ "--card-idx": idx }}
//               tabIndex={0}
//             >
//               <img
//                 src={product.image}
//                 alt={product.title}
//                 className="minimal-product-img"
//               />
//               <div className="minimal-product-info">
//                 <h4 className="minimal-product-title">{product.title}</h4>
//                 <div className="minimal-price">${product.price.toFixed(2)}</div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </main>
//   );
// }


import React, { useEffect, useState } from "react";
import { useTheme } from "../contexts/ThemeContext";
import "../styles/Home.css";

export default function Home() {
  const { themeName } = useTheme();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Sidebar open only default if theme2 and screen ≤ 991px
  const [sidebarOpen, setSidebarOpen] = useState(() => {
    if (themeName === "theme2" && window.innerWidth <= 991) {
      return true;
    }
    return false;
  });

  // Update sidebarOpen when themeName changes dynamically
  useEffect(() => {
    if (themeName === "theme2" && window.innerWidth <= 991) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, [themeName]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        const productsArray = Array.isArray(data) ? data : [];
        setProducts(productsArray);
        if (productsArray.length > 0) {
          setSelectedProduct(productsArray[0]); // Select first product by default
        }
      })
      .catch(() => alert("Failed to load products"))
      .finally(() => setLoading(false));
  }, []);

  const toggleSidebar = () => setSidebarOpen((prev) => !prev);

  // When product clicked in sidebar, select product and close sidebar on mobile
  const handleProductClick = (product) => {
    setSelectedProduct(product);
    if (window.innerWidth <= 991) {
      setSidebarOpen(false);
    }
  };

  return (
    <main className={`page-content page-${themeName}`} tabIndex={-1}>
      <h1 className="title">Welcome to Hipster Shop</h1>
      <p className="description">
        Discover a selection of quality products handpicked for your style and convenience.
      </p>

      <button className="shop-button" onClick={() => alert("Button clicked!")} type="button">
        Shop Now
      </button>

      {/* Gap between Shop Now and Sidebar toggle */}
      <div className="shop-button-gap" />

      {/* Sidebar toggle button - only visible on mobile and Theme 2 */}
      {themeName === "theme2" && (
        <button
          className="mobile-sidebar-toggle-btn"
          onClick={toggleSidebar}
          aria-expanded={sidebarOpen}
          aria-controls="sidebar"
          aria-label={sidebarOpen ? "Close Product Sidebar" : "Open Product Sidebar"}
        >
          {sidebarOpen ? "✕ Close Sidebar" : "☰ Open Sidebar"}
        </button>
      )}

      {loading ? (
        <p>Loading products...</p>
      ) : themeName === "theme2" ? (
        <>
          <div className={`sidebar-layout ${sidebarOpen ? "mobile-open" : ""}`}>
            <nav id="sidebar" className="sidebar" aria-label="Products Sidebar">
              <ul>
                {products.map((product) => (
                  <li
                    key={product.id}
                    tabIndex={0}
                    onClick={() => handleProductClick(product)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") handleProductClick(product);
                    }}
                    style={{
                      cursor: "pointer",
                      fontWeight: selectedProduct?.id === product.id ? "bold" : "normal",
                      backgroundColor:
                        selectedProduct?.id === product.id ? "var(--button-bg)" : "transparent",
                      color:
                        selectedProduct?.id === product.id ? "var(--button-text)" : "var(--text)",
                      padding: "8px 12px",
                      borderRadius: "6px",
                    }}
                    aria-selected={selectedProduct?.id === product.id}
                  >
                    {product.title}
                  </li>
                ))}
              </ul>
            </nav>
            <section className="sidebar-content" aria-live="polite">
              {selectedProduct ? (
                <div className="product-details-container">
                  <h2>{selectedProduct.title}</h2>
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.title}
                    className="selected-product-image"
                  />
                  <p>{selectedProduct.description}</p>
                  <p className="product-price">
                    <strong>Price: </strong>${selectedProduct.price.toFixed(2)}
                  </p>
                </div>
              ) : (
                <p>Select a product from sidebar</p> 
                // fallback, rarely shown due to default selection
              )}
            </section>
          </div>
        </>
      ) : themeName === "theme3" ? (
        // Theme 3 layout (colorful grid)
        <div className="grid-layout" role="list">
          {products.map((product, idx) => (
            <div
              key={product.id}
              className="product-card product-card--theme3 fade-appear"
              style={{ "--card-idx": idx }}
              tabIndex={0}
            >
              <div className="product-card-image-wrapper">
                <img
                  src={product.image}
                  alt={product.title}
                  className="product-card-image"
                />
                <button
                  className="wishlist-btn"
                  title="Add to wishlist"
                  aria-label={`Add ${product.title} to wishlist`}
                >
                  ♥
                </button>
              </div>
              <div className="product-card-content">
                <h3 className="product-title">{product.title}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-footer">
                  <div className="product-price">${product.price.toFixed(2)}</div>
                  <button className="add-to-cart-btn" type="button">Add to Cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        // Theme 1 layout (minimalist)
        <div className="row-layout-minimal">
          {products.map((product, idx) => (
            <div
              key={product.id}
              className="minimal-product-card"
              style={{ "--card-idx": idx }}
              tabIndex={0}
            >
              <img
                src={product.image}
                alt={product.title}
                className="minimal-product-img"
              />
              <div className="minimal-product-info">
                <h4 className="minimal-product-title">{product.title}</h4>
                <div className="minimal-price">${product.price.toFixed(2)}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
