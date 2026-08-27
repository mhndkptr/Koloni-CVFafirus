export function Loader({ fullScreen = false }: { fullScreen?: boolean }) {
  return (
    <div className={fullScreen ? "loader loader-full" : "loader"}>
      <span />
    </div>
  );
}
