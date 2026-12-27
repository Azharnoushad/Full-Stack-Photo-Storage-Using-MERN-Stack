import { FolderIcon, PlusIcon } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { DUMMY_ALBUMS_DATA } from "../assets/assets";
import Loading from "../components/common/Loading";

const Albums = () => {
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAlbums = async () => {
    setTimeout(() => {
      setAlbums(DUMMY_ALBUMS_DATA);
      setLoading(false);
    }, 1000);
  };

  useEffect(() => {
    fetchAlbums();
  }, []);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <FolderIcon className="size-5 text-red-500" />
            <h1 className="text-2xl font-heading font-semibold text-slate-900 tracking-tight">
              Albums
            </h1>
            {albums.length > 0 && (
              <span className="text-xs font-medium text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
                {albums.length}
              </span>
            )}
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Group your photos into beautiful stories
          </p>
        </div>

        <button type="button" className="btn-primary self-start">
          <PlusIcon className="size-4" />
          New Album
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-24 text-slate-400">
          <Loading />
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          <div className="album-card-create">
            <div className="size-10 rounded-full bg-red-50 flex items-center justify-center mb-3">
              <PlusIcon className="size-5 text-red-500" />
            </div>
            <span className="text-sm font-medium text-slate-700">New Album</span>
          </div>

          {albums.map((album) => {
            const cover =
              album.photos?.[0]?.thumbnailUrl || album.photos?.[0]?.url;
            const count = album.photos?.length || 0;

            return (
              <Link
                key={album._id}
                to={`/albums/${album._id}`}
                className="block"
              >
                <div className="album-card">
                  {cover ? (
                    <img
                      src={cover}
                      alt={album.title}
                      className="size-full object-cover"
                    />
                  ) : (
                    <div className="size-full bg-slate-100" />
                  )}
                </div>
                <div className="mt-2 px-0.5">
                  <p className="text-sm font-medium text-slate-800 truncate">
                    {album.title}
                  </p>
                  <p className="text-xs text-slate-400">
                    {count} {count === 1 ? "item" : "items"}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Albums;
