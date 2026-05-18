import {
  useState,
} from "react";

import {
  useShipments,
} from "../hooks/useShipments";

import {
  useShipmentAnalytics,
} from "../hooks/useShipmentAnalytics";

import ShipmentStatsCard from "../components/cards/AdminShipmentStatsCard";

import ShipmentsTable from "../components/tables/AdminShipmentsTable";

import ShipmentSearch from "../components/filters/AdminShipmentSearch";

import ShipmentStatusFilter from "../components/filters/AdminShipmentStatusFilter";

import ShipmentRegionFilter from "../components/filters/AdminShipmentRegionFilter";

const ShipmentsPage = () => {
  const [search, setSearch] =
    useState("");

  const [status, setStatus] =
    useState("ALL");

  const [region, setRegion] =
    useState("ALL");

  const {
    shipments,
    loading,
  } = useShipments();

  const analytics =
    useShipmentAnalytics(
      shipments
    );

  const filteredShipments =
    shipments.filter((shipment) => {
      const matchSearch =
        shipment.id
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        shipment.customer
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchStatus =
        status === "ALL" ||
        shipment.status === status;

      const matchRegion =
        region === "ALL" ||
        shipment.region === region;

      return (
        matchSearch &&
        matchStatus &&
        matchRegion
      );
    });

  return (
    <div className="p-6 bg-[#f7f8fc] min-h-screen">

      {/* Header */}

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold">
            Shipment Management
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            Manage all shipment operations
          </p>
        </div>

        <button className="px-4 py-2 rounded-lg bg-black text-white text-sm">
          + Create Shipment
        </button>
      </div>

      {/* KPI */}

      <div className="grid grid-cols-5 gap-4 mb-6">

        <ShipmentStatsCard
          title="Total Shipments"
          value={analytics.total}
        />

        <ShipmentStatsCard
          title="Delivering"
          value={analytics.delivering}
        />

        <ShipmentStatsCard
          title="Delivered"
          value={analytics.delivered}
        />

        <ShipmentStatsCard
          title="Failed"
          value={analytics.failed}
        />

        <ShipmentStatsCard
          title="Success Rate"
          value={`${analytics.successRate}%`}
        />
      </div>

      {/* Filters */}

      <div className="bg-white border rounded-xl p-4 mb-6 flex gap-3">

        <ShipmentSearch
          value={search}
          onChange={setSearch}
        />

        <ShipmentStatusFilter
          value={status}
          onChange={setStatus}
        />

        <ShipmentRegionFilter
          value={region}
          onChange={setRegion}
        />
      </div>

      {/* Table */}

      <div className="bg-white border rounded-xl p-4">

        <ShipmentsTable
          shipments={
            filteredShipments
          }
          loading={loading}
        />

      </div>
    </div>
  );
};

export default ShipmentsPage;