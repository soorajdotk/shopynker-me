import { useState } from "react";
import Input from "../ui/Input";

const AddProduct = () => {
  const [formData, setFormData] = useState({
    name: "",
  });

  return (
    <div  className="flex flex-col gap-2 p-2">
      <Input
        type="text"
        label="Product Name"
        placeholder="Enter Product Name"
        required={true}
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
      />
    </div>
  );
};

export default AddProduct;
