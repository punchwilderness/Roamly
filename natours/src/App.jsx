import { Routes, Route } from 'react-router-dom';
import Layout from './layouts/layout';

import Home from './pages/Home';
import TourDetails from './pages/TourDetails';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/tours/:slug" element={<TourDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>
    </Routes>
  );
}

export default App;
