import { FilmIcon, ImageIcon, UploadIcon } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { DUMMY_MEDIA } from "../assets/assets";
import Loading from "../components/common/Loading";
import PhotoGrid from "../components/photos/PhotoGrid";

const PhotosPage = () => {
  const { searchQuery, onOpenUpload, openCreateAlbum } = useOutletContext();
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedIds, setSelectedIds] = useState([]);
  const [filterType, setFilterType] = useState("all");

  const fetchPhotos = async () => {
    setTimeout(() => {
      setPhotos(DUMMY_MEDIA);
      setLoading(false);
    }, 1000);
  };
  useEffect(() => {
    fetchPhotos();
  }, [searchQuery, filterType]);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* header info */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-heading font-semibold text-slate-900 tracking-tight">
              Photos & Videos
            </h1>
            {photos.length > 0 && (
              <span className="text-xs font-medium text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
                {photos.length}
              </span>
            )}
          </div>
          <p className="text-sm text-slate-400 mt-1">
            All your preserved photos and videos, automatically organized by date
          </p>
        </div>

        <div className="flex items-center gap-1 self-start bg-slate-100 rounded-full p-1">
          <button
            type="button"
            className={`px-3.5 py-1.5 text-sm rounded-full transition ${
              filterType === "all"
                ? "bg-white text-slate-900 font-medium shadow-sm"
                : "text-slate-500"
            }`}
          >
            All
          </button>
          <button
            type="button"
            className={`flex items-center gap-1.5 px-3.5 py-1.5 text-sm rounded-full transition ${
              filterType === "image"
                ? "bg-white text-slate-900 font-medium shadow-sm"
                : "text-slate-500"
            }`}
          >
            <ImageIcon className="size-3.5" />
            Photos
          </button>
          <button
            type="button"
            className={`flex items-center gap-1.5 px-3.5 py-1.5 text-sm rounded-full transition ${
              filterType === "video"
                ? "bg-white text-slate-900 font-medium shadow-sm"
                : "text-slate-500"
            }`}
          >
            <FilmIcon className="size-3.5" />
            Videos
          </button>
        </div>
      </div>

      <hr className="border-slate-200" />

      {/* media content */}
      {loading ? (
        <div className="flex items-center justify-center py-24 text-slate-400">
          <Loading />
        </div>
      ) : photos.length === 0 ? (
        <div className="empty-state-card">
          <h2 className="text-lg font-semibold text-slate-800">
            Your media library is empty
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Upload high quality photos and videos from your computer.
          </p>
          <button
            type="button"
            className="btn-primary mx-auto mt-6"
          >
            <UploadIcon className="size-4" />
            Upload Media Now
          </button>
        </div>
      ) : (
        <PhotoGrid photos={photos} />
      )}
    </div>
  );
};

export default PhotosPage;
