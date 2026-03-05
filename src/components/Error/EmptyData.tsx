const EmptyData = ({ text = "No Data Found" }: { text: string }) => {
  return (
    <div className="text-center bg-white rounded-lg w-full h-40 flex justify-center items-center">
      <span>{text}</span>
    </div>
  );
};

export default EmptyData;
