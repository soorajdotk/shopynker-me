import CustomerItem from "./CustomerItem";

const CustomersList = () => {
  return (
    <div>
      <h2 className="text-xl font-semibold pb-4">My Customers</h2>
      <div className="flex flex-col gap-2">
        <CustomerItem />
        <CustomerItem />
        <CustomerItem />
        <CustomerItem />
      </div>
    </div>
  );
};

export default CustomersList;
