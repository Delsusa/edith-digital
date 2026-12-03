import React from "react"
import ReactDOM from "react-dom/client"
import { HelmetProvider } from "react-helmet-async"
import { RouterProvider } from "react-router-dom"
import { Providers } from "./app/providers"
import { router } from "./app/router"
import "./index.css"

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HelmetProvider>
      <Providers>
        <RouterProvider router={router} />
      </Providers>
    </HelmetProvider>
  </React.StrictMode>,
)
