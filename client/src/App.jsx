import { Toaster } from "react-hot-toast";
import { Navigate, Route, Routes } from "react-router-dom";
import PhotosPage from "./pages/PhotosPage";
import AuthPage from "./pages/AuthPage";
import AppLayout from "./components/layout/AppLayout";
import FavoritesPage from "./pages/FavoritesPage";
import Albums from "./pages/Albums";
import AlbumDetails from "./pages/AlbumDetails";
import TrashPage from "./pages/TrashPage";

const App = () => {
  return (
    <>
      <Toaster position="bottom-right" />

      <Routes>
        {/* Public Route */}
        <Route path="/login" element={<AuthPage />} />

        {/* Protected route */}

        <Route element={<AppLayout />}>
          <Route path="/" element={<PhotosPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/albums" element={<Albums />} />
          <Route path="/albums/:id" element={<AlbumDetails />} />
          <Route path="/trash" element={<TrashPage />} />
        </Route>

        {/* fallback */}

        <Route path="*" element={<Navigate to={"/"} replace />} />
      </Routes>
    </>
  );
};

export default App;
