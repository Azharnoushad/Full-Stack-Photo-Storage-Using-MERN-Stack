import { StarIcon } from "lucide-react";
import React, { useEffect, useState } from "react";
import { DUMMY_MEDIA } from "../assets/assets";
import Loading from "../components/common/Loading";
import PhotoGrid from "../components/photos/PhotoGrid";

const FavoritesPage = () => {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFavorites = async () => {
    setTimeout(() => {
      setPhotos(DUMMY_MEDIA.filter((item) => item.isFavorite));
      setLoading(false);
    }, 1000);
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-heading font-semibold text-slate-900 tracking-tight">
            Favorites
          </h1>
          {photos.length > 0 && (
            <span className="text-xs font-medium text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
              {photos.length}
            </span>
          )}
        </div>
        <p className="text-sm text-slate-400 mt-1">
          Your starred photos and videos for quick access
        </p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-24 text-slate-400">
          <Loading />
        </div>
      ) : photos.length === 0 ? (
        <div className="empty-state-card">
          <StarIcon className="size-8 text-amber-400 mx-auto mb-3" />
          <h2 className="text-lg font-semibold text-slate-800">
            No favorites yet
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Star photos and videos to find them quickly here.
          </p>
        </div>
      ) : (
        <PhotoGrid photos={photos} showDateSelect={false} />
      )}
    </div>
  );
};

export default FavoritesPage;
