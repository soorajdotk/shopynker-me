const ActiveDot = ({ active }: { active: boolean }) => {
  return (
    <div className="bg-[#fff] flex items-center justify-center self-start p-2 rounded-bl-md absolute top-0 right-0">
      <div
        className={`${
          active ? "bg-[#15FB34]" : "bg-[#DCDCDC]"
        } rounded-full size-2 `}
      />
    </div>
  );
};

export default ActiveDot;
