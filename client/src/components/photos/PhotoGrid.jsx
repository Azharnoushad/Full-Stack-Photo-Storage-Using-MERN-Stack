import { PlayIcon, StarIcon } from "lucide-react";
import { formatGroupDate } from "../../utils/formatDate";

const groupByDate = (items) => {
  const groups = {};

  items.forEach((item) => {
    const key = new Date(item.createdAt).toDateString();
    if (!groups[key]) groups[key] = [];
    groups[key].push(item);
  });

  return Object.entries(groups).sort(
    ([a], [b]) => new Date(b) - new Date(a),
  );
};

const PhotoGrid = ({ photos = [], showDateSelect = true }) => {
  const groupedPhotos = groupByDate(photos);

  return (
    <div className="space-y-8">
      {groupedPhotos.map(([dateKey, items]) => (
        <section key={dateKey} className="space-y-3">
          <div className="flex items-center gap-2.5">
            {showDateSelect && (
              <span className="size-5 rounded-full border border-slate-300 bg-white shrink-0" />
            )}
            <h2 className="text-sm font-medium text-slate-800">
              {formatGroupDate(items[0].createdAt)}
            </h2>
            <span className="text-sm text-slate-400">({items.length})</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {items.map((item) => (
              <div
                key={item._id}
                className="photo-card-container photo-card-hover group aspect-4/3"
              >
                <img
                  src={item.thumbnailUrl || item.url}
                  alt={item.title}
                  className="photo-card-img"
                />

                <div className="photo-card-overlay" />

                <button
                  type="button"
                  className="photo-card-select-btn photo-card-select-inactive"
                />

                <button
                  type="button"
                  className={`absolute top-2.5 right-2.5 ${
                    item.isFavorite
                      ? "photo-card-favorite-active"
                      : "photo-card-favorite-inactive"
                  }`}
                >
                  <StarIcon
                    className={`size-3.5 ${item.isFavorite ? "fill-amber-500" : ""}`}
                  />
                </button>

                {item.mediaType === "video" && (
                  <div className="photo-card-video-badge">
                    <PlayIcon className="size-2.5 fill-white" />
                    Video
                  </div>
                )}

                <p className="photo-card-title">{item.title}</p>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default PhotoGrid;
