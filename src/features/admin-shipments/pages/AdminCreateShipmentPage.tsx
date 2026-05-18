

import CreateShipmentForm from "../components/forms/AdminCreateShipmentForm";

const CreateShipmentPage = () => {
  return (
    <div className="p-6 bg-[#f7f8fc] min-h-screen">

      <div className="bg-white border rounded-xl p-6 max-w-4xl">

        <div className="mb-6">

          <h1 className="text-2xl font-semibold">
            Create Shipment
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            Create a new shipment order
          </p>

        </div>

        <CreateShipmentForm />

      </div>
    </div>
  );
};

export default CreateShipmentPage;