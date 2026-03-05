import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { useState } from "react";
import TableMessage from "./TableMessage";
import SheetWrapper from "../ui/SheetWrapper";
import { useQuery } from "@tanstack/react-query";
import ImageViewer from "./elements/ImageViewer";
import DeleteButton from "../Button/DeleteButton";
import ConfirmationBox from "../ui/ConfirmationBox";
import AddFormButton from "../Button/AddFormButton";
import AdminSearchBar from "../Search/AdminSearchBar";
import AddPromotionForm from "../AdminForm/AddPromotionForm";
import usePromotionActions from "@/hooks/usePromotionActions";
import { getPromotions } from "@/services/admin/promotion_api";
import type { PromotionDataType } from "../AdminForm/types/PromotionFormType";

const PromotionTable = () => {
    const [search, setSearch] = useState("");
    const { remove } = usePromotionActions();
    const { data, isLoading, isError, error, isFetching } = useQuery({
        queryKey: ["AdminPromotions", search],
        queryFn: () => getPromotions(),
    });

    return (
        <div className="w-full p-5 bg-[#F9F9F9] flex flex-col gap-5">
            <h1 className="text-4xl font-medium">Promotions</h1>

            <div className="flex justify-between gap-4">
                <AdminSearchBar
                    onSearch={(query: string) => {
                        setSearch(query);
                    }}
                    placeholder="Search Promotions"
                />

                <SheetWrapper
                    side="right"
                    title="Add Promotion"
                    trigger={<AddFormButton text={"Add Promotion"} />}
                    children={<AddPromotionForm />}
                    className="bg-[#F9F9F9]"
                />
            </div>

            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Id</TableHead>
                        <TableHead>Image</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Redirect Url</TableHead>
                        <TableHead className="text-right pr-10">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {isError ? (
                        <TableMessage
                            message={error.message}
                            colSpan={6}
                            className={"text-red-500"}
                        />
                    ) : isLoading || isFetching ? (
                        <TableMessage message="Fetching promotions..." colSpan={6} />
                    ) : !data || !data.data || data.data.length === 0 ? (
                        <TableMessage message="No Promotions found" colSpan={6} />
                    ) : (
                        data.data.map((item: PromotionDataType) => (
                            <TableRow key={item.id}>
                                <TableCell>{item.id}</TableCell>
                                <TableCell>
                                    <ImageViewer url={item.imageUrl} />
                                </TableCell>
                                <TableCell>{item.description}</TableCell>
                                <TableCell>{item.redirectUrl}</TableCell>
                                <TableCell className="text-right ">
                                    <ConfirmationBox
                                        trigger={<DeleteButton />}
                                        confirmText="Delete"
                                        title="Delete Promotion"
                                        description="Are you sure you want to delete this promotion? This action cannot be undone."
                                        onClick={() => {
                                            remove(item.id);
                                        }}
                                    />
                                </TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>
        </div>
    );
};

export default PromotionTable;
