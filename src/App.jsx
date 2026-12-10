import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./Components/ProtectedRoute";
import AdminPannal from "./Pages/dashboard/AdminPannal";
import SignIn from "./Pages/Login/SignIn";
import SignUp from "./Pages/Login/SignUp";
import Admin from "./Pages/admin/Admin";
import NewAdmin from "./Pages/admin/NewAdmin";

import ListHomes from "./Pages/property/ListHomes";
import ListLands from "./Pages/property/ListLands";
import ListHotels from "./Pages/property/ListHotels";
import ListVillas from "./Pages/property/ListVillas";
import ListApartments from "./Pages/property/ListApartments";

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <AdminPannal />
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<SignIn />} />
        <Route path="/register" element={<SignUp />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          }
        />
        <Route
          path="/new-admin"
          element={
            <ProtectedRoute>
              <NewAdmin />
            </ProtectedRoute>
          }
        />
        <Route
          path="/list-homes"
          element={
            <ProtectedRoute>
              <ListHomes />
            </ProtectedRoute>
          }
        />
        <Route
          path="/list-lands"
          element={
            <ProtectedRoute>
              <ListLands />
            </ProtectedRoute>
          }
        />
        <Route
          path="/list-hotels"
          element={
            <ProtectedRoute>
              <ListHotels />
            </ProtectedRoute>
          }
        />
        <Route
          path="/list-villas"
          element={
            <ProtectedRoute>
              <ListVillas />
            </ProtectedRoute>
          }
        />
        <Route
          path="/list-apartments"
          element={
            <ProtectedRoute>
              <ListApartments />
            </ProtectedRoute>
          }
        />
      </Routes>
    </AuthProvider>
  );
}

export default App;
