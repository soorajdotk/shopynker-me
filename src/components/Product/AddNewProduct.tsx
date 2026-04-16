import { useState } from "react";
import CreateNewProduct from "./CreateNewProduct";
import AddExistingProduct from "./AddExistingProduct";

const AddProduct = ({ isStandalone = false }: { isStandalone?: boolean }) => {
  const [newProduct, setNewProduct] = useState<boolean>(false);

  if (newProduct) return <CreateNewProduct isStandalone={isStandalone} />;
  else return <AddExistingProduct setNewProduct={setNewProduct} isStandalone={isStandalone} />;
};

export default AddProduct;
