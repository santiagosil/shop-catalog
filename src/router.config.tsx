import {createBrowserRouter} from "react-router";

import CatalogPage from "./pages/Catalog";
import {ProductDetailsPage} from "./pages/ProductDetails";
import {CartPage} from "./pages/Cart";
import {MainLayout} from "./layouts/main.layout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <CatalogPage />,
      },
      {
        path: "product/:productId",
        element: <ProductDetailsPage />,
      },
      {
        path: "cart",
        element: <CartPage />,
      },
    ],
  },
]);
