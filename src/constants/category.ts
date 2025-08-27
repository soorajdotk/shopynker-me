type Category = {
  id: number;
  name: string;
};

const categoryOptions: Category[] = [
  { id: 1, name: "Grocery" },
  { id: 2, name: "Clothing" },
  { id: 3, name: "Electronics" },
];

const categories = [
  { value: 1, label: "Electronics" },
  { value: 2, label: "Books" },
  { value: 3, label: "Clothing" },
];

const categoryTypes = [
  {
    value: "shop",
    label: "Shop",
  },
  {
    value: "product",
    label: "Product",
  },
  {
    value: "service",
    label: "Service",
  },
];

export { categoryOptions, categories, categoryTypes };
