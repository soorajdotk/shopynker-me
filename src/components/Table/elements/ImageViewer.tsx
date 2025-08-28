const ImageViewer = ({ url }: { url: string }) => {
  return <img src={url} alt="image" className="w-40 h-20 rounded-md" />;
};

export default ImageViewer;
