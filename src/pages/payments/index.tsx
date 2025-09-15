<<<<<<< HEAD
"use client";
=======
import { columns, type Payment } from "./columns"
import { DataTable } from "../../components/common/data-table"
 function getData(): Payment[] {
  // Fetch data from your API here.
  return [
    {
      id: "728ed52f",
      amount: 100,
      status: "pending",
      email: "m@example.com",
      name: "John De",
    },
    
    // ...
  ]
}
>>>>>>> ec08592b689b3bd5df46302db539207e98654430

import { useState, useEffect } from "react";
import axios from "axios";
import { columns, type Booking } from "./columns";
import { DataTable } from "../../components/data-table/data-table";
import type { ColumnFiltersState } from "@tanstack/react-table";
import { debounce } from "lodash";

const API_URL = "http://api-hotel.test/api/bookings";

export default function BookingPage() {
  const [data, setData] = useState<Booking[]>([]);
  const [pageCount, setPageCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageIndex, setPageIndex] = useState(0);
  const [perPage, setPerPage] = useState(10);
  const [sorting, setSorting] = useState<{ id: string; desc: boolean }[]>([]);
  const [filters, setFilters] = useState<ColumnFiltersState>([]);
  const [debouncedFilters, setDebouncedFilters] = useState<ColumnFiltersState>([]);
  const [loading, setLoading] = useState(true);
  const [isFilterLoading, setIsFilterLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const debouncedSetFilters = debounce((newFilters: ColumnFiltersState) => {
    setDebouncedFilters(newFilters);
    setIsFilterLoading(true);
  }, 300);

  useEffect(() => {
    debouncedSetFilters(filters);
  }, [filters]);

  const fetchData = async () => {
    try {
      const params = new URLSearchParams({
        page: currentPage.toString(),
        per_page: perPage.toString(),
      });

      if (sorting.length > 0) {
        params.append("sort_by", sorting[0].id);
        params.append("sort_dir", sorting[0].desc ? "desc" : "asc");
      }

      debouncedFilters.forEach((filter) => {
        if (filter.id === "email") {
          params.append(filter.id, filter.value as string);
        }
        if (filter.id === "status" && filter.value !== "all") {
          params.append(filter.id, filter.value as string);
        }
      });

      const response = await axios.get(API_URL, { params });
      setData(response.data.data);
      setPageCount(response.data.last_page);
      setError(null);
    } catch (err) {
      setError("Failed to fetch data");
      console.error(err);
    } finally {
      setLoading(false);
      setIsFilterLoading(false);
    }
  };

  useEffect(() => {
    if (!isFilterLoading) setLoading(true);
    fetchData();
  }, [currentPage, perPage, sorting, debouncedFilters]);

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    setPageIndex(newPage - 1);
  };

  const handlePerPageChange = (newPerPage: number) => {
    setPerPage(newPerPage);
    setCurrentPage(1);
    setPageIndex(0);
  };

  useEffect(() => {
    setCurrentPage(1);
    setPageIndex(0);
  }, [debouncedFilters]);

  if (error) return <div>Error: {error}</div>;

  return (
    <div className="container mx-auto py-10">
      <DataTable
        columns={columns({
          onEdit: (booking: Booking) => setSelectedBooking(booking),
          onDelete: (id: string) => handleDelete(id),
        })}
        data={data}
        pageCount={pageCount}
        pageIndex={pageIndex}
        pageSize={perPage}
        filters={filters}
        isFilterLoading={isFilterLoading}
        onPageChange={handlePageChange}
        onPerPageChange={handlePerPageChange}
        onSortingChange={setSorting}
        onFiltersChange={setFilters}
        onRefresh={fetchData}
      />
    </div>
  );

  function handleDelete(id: string) {
    if (confirm("Are you sure you want to delete this booking?")) {
      axios
        .delete(`${API_URL}/${id}`)
        .then(() => {
          fetchData();
        })
        .catch((err) => {
          console.error(err);
          setError("Failed to delete booking");
        });
    }
  }
}