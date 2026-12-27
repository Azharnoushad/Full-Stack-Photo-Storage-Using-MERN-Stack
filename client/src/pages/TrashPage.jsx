import { PlayIcon, RotateCcwIcon, Trash2Icon } from "lucide-react";
import React, { useEffect, useState } from "react";
import { DUMMY_MEDIA } from "../assets/assets";
import Loading from "../components/common/Loading";

const formatFileSize = (bytes = 0) => {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const getDaysLeft = (trashedAt) => {
  if (!trashedAt) return 30;
  const elapsed = Date.now() - new Date(trashedAt).getTime();
  const daysPassed = Math.floor(elapsed / (1000 * 60 * 60 * 24));
  return Math.max(0, 30 - daysPassed);
};

const TrashPage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTrash = async () => {
    setTimeout(() => {
      setItems(DUMMY_MEDIA.filter((item) => item.isTrash));
      setLoading(false);
    }, 1000);
  };

  useEffect(() => {
    fetchTrash();
  }, []);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Trash2Icon className="size-5 text-red-500" />
            <h1 className="text-2xl font-heading font-semibold text-slate-900 tracking-tight">
              Trash
            </h1>
            {items.length > 0 && (
              <span className="text-xs font-medium text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
                {items.length}
              </span>
            )}
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Items in trash can be restored or permanently removed
          </p>
        </div>

        {items.length > 0 && (
          <button
            type="button"
            className="flex items-center gap-1.5 self-start px-3 py-1.5 rounded-full bg-red-50 text-red-600 text-sm font-medium"
          >
            <Trash2Icon className="size-3.5" />
            Clear Trash
          </button>
        )}
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-24 text-slate-400">
          <Loading />
        </div>
      ) : items.length === 0 ? (
        <div className="empty-state-card">
          <Trash2Icon className="size-8 text-slate-300 mx-auto mb-3" />
          <h2 className="text-lg font-semibold text-slate-800">Trash is empty</h2>
          <p className="text-sm text-slate-500 mt-2">
            Deleted photos and videos will appear here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {items.map((item) => (
            <div key={item._id} className="space-y-2">
              <div className="photo-card-container group aspect-4/3">
                <img
                  src={item.thumbnailUrl || item.url}
                  alt={item.title}
                  className="photo-card-img"
                />
                {item.mediaType === "video" && (
                  <div className="photo-card-video-badge">
                    <PlayIcon className="size-2.5 fill-white" />
                    Video
                  </div>
                )}
              </div>

              <div className="px-0.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-medium text-slate-800 truncate">
                    {item.title}
                  </p>
                  <div className="flex items-center gap-0.5 shrink-0">
                    <button
                      type="button"
                      className="p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                      title="Restore"
                    >
                      <RotateCcwIcon className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      className="p-1 rounded-full text-red-400 hover:text-red-600 hover:bg-red-50"
                      title="Delete permanently"
                    >
                      <Trash2Icon className="size-3.5" />
                    </button>
                  </div>
                </div>
                <p className="text-xs text-slate-400">
                  {formatFileSize(item.size)} · {getDaysLeft(item.trashedAt)} days
                  left
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TrashPage;
