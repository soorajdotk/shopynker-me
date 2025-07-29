import { useState } from "react";
import AddNewProduct from "./CreateNewProduct";
import AddExistingProduct from "./AddExistingProduct";

const AddProduct = () => {
  const [newProduct, setNewProduct] = useState<boolean>(false);

  if (newProduct) return <AddNewProduct setNewProduct={setNewProduct} />;
  else return <AddExistingProduct setNewProduct={setNewProduct} />;
};

export default AddProduct;
