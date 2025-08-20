import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getCategories } from "@/services/admin/category_api";
import { useQuery } from "@tanstack/react-query";
import SheetWrapper from "../ui/SheetWrapper";

const CategoryTable = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["category"],
    queryFn: () => getCategories(),
  });

  console.log(data);

  return (
    <div className="w-full p-5 bg-[#F9F9F9] flex flex-col gap-5">
      <h1 className="text-4xl font-medium">Category</h1>

      <div className="flex justify-between">
        <input
          type="text"
          placeholder="Search"
          className="p-2 bg-[#fff] border border-gray-300 rounded-md"
        />

        <SheetWrapper
          children={<div>hello</div>}
          title="Add Category"
          trigger={<button>Add Category</button>}
          side="right"
        />
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Invoice</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Method</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>INV001</TableCell>
            <TableCell>Paid</TableCell>
            <TableCell>Credit Card</TableCell>
            <TableCell className="text-right">$250.00</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
};

export default CategoryTable;
