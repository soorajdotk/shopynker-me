const ImageName = ({ url, text }: { url: string; text: string }) => {
  return (
    <div className="flex items-center gap-2 justify-start">
      {url && <img className="w-20 h-20 rounded-md" src={url} alt={text} />}
      <span className="font-medium text-[#374151]">{text}</span>
    </div>
  );
};

export default ImageName;
