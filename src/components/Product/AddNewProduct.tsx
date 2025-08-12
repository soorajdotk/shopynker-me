import { useState } from "react";
import CreateNewProduct from "./CreateNewProduct";
import AddExistingProduct from "./AddExistingProduct";

const AddProduct = () => {
  const [newProduct, setNewProduct] = useState<boolean>(false);

  if (newProduct) return <CreateNewProduct setNewProduct={setNewProduct} />;
  else return <AddExistingProduct setNewProduct={setNewProduct} />;
};

export default AddProduct;
