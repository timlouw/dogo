import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import Breeds from './pages/Breeds/Breeds';
import Favourites from './pages/Favourites/Favourites';
import NotFound from './pages/NotFound/NotFound';
import Login from './pages/Login/Login';
import MyAccount from './pages/MyAccount/MyAccount';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';
import PublicRoute from './components/PublicRoute/PublicRoute';

export const router = createBrowserRouter([
  {
    element: <PublicRoute />,
    children: [
      {
        path: '/login',
        element: <Login />,
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    errorElement: <NotFound />,
    children: [
      {
        path: '/',
        element: <App />,
        children: [
          {
            index: true,
            element: <Breeds />,
          },
          {
            path: 'favourites',
            element: <Favourites />,
          },
          {
            path: 'my-account',
            element: <MyAccount />,
          },
        ],
      },
    ],
  },
]);
