const CreateShipmentForm = () => {
  return (
    <form className="space-y-4">

      <input
        placeholder="Customer Name"
        className="w-full border rounded-lg px-4 py-2"
      />

      <input
        placeholder="Receiver Address"
        className="w-full border rounded-lg px-4 py-2"
      />

      <button className="px-4 py-2 bg-black text-white rounded-lg">
        Create Shipment
      </button>

    </form>
  );
};

export default CreateShipmentForm;