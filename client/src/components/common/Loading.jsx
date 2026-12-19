const Loading = () => {
  return (
    <span
      className="inline-flex items-center justify-center"
      role="status"
      aria-label="Loading"
    >
      <span className="size-5 animate-spin rounded-full border-2 border-current border-t-transparent" />
      <span className="sr-only">Loading</span>
    </span>
  );
};

export default Loading;
