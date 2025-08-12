import React from "react";

interface Props {
  message: string;
  onClick: () => void;
}

const ErrorRefetch: React.FC<Props> = ({ message, onClick }) => {
  return (
    <div className="flex bg-[#ebf5ff] w-full items-center h-60 p-4 gap-2">
      <p className="text-red-500">{message}</p>
      <button
        onClick={onClick}
        className="underline cursor-pointer text-[#2563EB]"
      >
        Refetch
      </button>
    </div>
  );
};

export default ErrorRefetch;
