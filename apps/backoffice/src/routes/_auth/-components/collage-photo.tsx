export interface CollagePhotoProps {
  height: number;
  src: string;
  width: number;
}

export function CollagePhoto({ height, src, width }: CollagePhotoProps) {
  return (
    <img
      alt=""
      className="absolute inset-0 size-full object-cover"
      height={height}
      src={src}
      width={width}
    />
  );
}
