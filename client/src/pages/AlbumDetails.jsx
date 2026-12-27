import {
  ArrowLeftIcon,
  CalendarIcon,
  PlusIcon,
  Trash2Icon,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { DUMMY_ALBUMS_DATA } from "../assets/assets";
import Loading from "../components/common/Loading";
import PhotoGrid from "../components/photos/PhotoGrid";
import { formatCreatedDate } from "../utils/formatDate";

const AlbumDetails = () => {
  const { id } = useParams();
  const [album, setAlbum] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchAlbum = async () => {
    setTimeout(() => {
      const found = DUMMY_ALBUMS_DATA.find((item) => item._id === id) || null;
      setAlbum(found);
      setLoading(false);
    }, 1000);
  };

  useEffect(() => {
    setLoading(true);
    fetchAlbum();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 text-slate-400">
        <Loading />
      </div>
    );
  }

  if (!album) {
    return (
      <div className="max-w-7xl mx-auto space-y-6">
        <Link
          to="/albums"
          className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800"
        >
          <ArrowLeftIcon className="size-4" />
          Back to Albums
        </Link>
        <div className="empty-state-card">
          <h2 className="text-lg font-semibold text-slate-800">
            Album not found
          </h2>
        </div>
      </div>
    );
  }

  const photos = album.photos || [];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <Link
        to="/albums"
        className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800"
      >
        <ArrowLeftIcon className="size-4" />
        Back to Albums
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-heading font-semibold text-slate-900 tracking-tight">
            {album.title}
          </h1>
          <div className="flex items-center gap-3 mt-1.5 text-sm text-slate-400">
            <span>
              {photos.length} {photos.length === 1 ? "photo" : "photos"}
            </span>
            <span className="flex items-center gap-1">
              <CalendarIcon className="size-3.5" />
              Created {formatCreatedDate(album.createdAt)}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start">
          <button
            type="button"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-50 text-red-600 text-sm font-medium"
          >
            <PlusIcon className="size-4" />
            Add Photos
          </button>
          <button
            type="button"
            className="p-2 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100"
          >
            <Trash2Icon className="size-4" />
          </button>
        </div>
      </div>

      {photos.length === 0 ? (
        <div className="empty-state-card">
          <h2 className="text-lg font-semibold text-slate-800">
            This album is empty
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Add photos and videos to start this album.
          </p>
        </div>
      ) : (
        <PhotoGrid photos={photos} />
      )}
    </div>
  );
};

export default AlbumDetails;
