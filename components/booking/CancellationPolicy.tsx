const CancellationPolicy = () => (
  <div className="mt-6 bg-white p-6 shadow-md rounded-lg">
    <h2 className="text-xl font-semibold mb-3">Cancellation policy</h2>
    <p className="text-gray-600 leading-relaxed">
      Free cancellation before Aug 23. Cancel before check-in on Aug 24 for a partial refund.
    </p>

    <h2 className="text-xl font-semibold mt-6 mb-3">Ground Rules</h2>
    <ul className="text-gray-600 space-y-2">
      <li className="flex items-start">
        <span className="text-green-500 mr-2 mt-1">✓</span>
        Follow the house rules
      </li>
      <li className="flex items-start">
        <span className="text-green-500 mr-2 mt-1">✓</span>
        Treat your Host&apos;s home like your own
      </li>
    </ul>
  </div>
);

export default CancellationPolicy;
