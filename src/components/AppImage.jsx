export default function AppImage({
  src,
  alt = '',
  fill,
  className = '',
  loading,
  onError,
  sizes,
  // Ignore Next-only optimization props cleanly
  priority: _priority,
  unoptimized: _unoptimized,
  ...rest
}) {
  const fillClasses = fill ? 'absolute inset-0 w-full h-full' : '';
  return (
    <img
      src={src}
      alt={alt}
      sizes={sizes}
      loading={loading}
      onError={onError}
      className={`${fillClasses} ${className}`.trim()}
      {...rest}
    />
  );
}
