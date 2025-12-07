
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Registration from './pages/Registration.tsx';
import Sign from './pages/Sign.tsx';

const router = createBrowserRouter([
  { path: "/",
    element: <App />,
    children:[

      {
        path:"sign",
        element:<Sign/>
      },
      {
        path:"registration",
        element:<Registration/>
      }
    ] },
 
]);

createRoot(document.getElementById('root')!).render(
  <RouterProvider router={router} />
)
