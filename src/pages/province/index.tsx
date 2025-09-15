"use client"

import { columns, type Province } from "./columns"
import { DataTable } from "../../components/data-table/data-table"
import axiosInstance from "@/api/axiosInstance";
import type { ApiResponse } from "@/types/api";

async function fetchProvince() {
  const res = await axiosInstance.get<ApiResponse<Province[]>>(
   '/provinces'
  );
  return res.data;
}
export default async function ProvincePage() {
  const data = await fetchProvince()

  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={data.data} />
    </div>
  )
}