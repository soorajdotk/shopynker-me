const ActiveDot = ({
  active,
  right = true,
}: {
  active: boolean;
  right?: boolean;
}) => {
  return (
    <div
      className={`bg-[#fff] flex items-center justify-center self-start p-[5px] absolute top-0 ${
        right ? "right-0 rounded-bl-md" : "left-0 rounded-br-md"
      }`}
    >
      <div
        className={`${
          active ? "bg-[#15FB34]" : "bg-[#DCDCDC]"
        } rounded-full size-2 `}
      />
    </div>
  );
};

export default ActiveDot;
