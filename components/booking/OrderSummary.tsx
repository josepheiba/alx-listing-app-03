import React from 'react';
import Image from 'next/image';

interface BookingDetails {
  propertyName: string;
  price: number;
  bookingFee: number;
  totalNights: number;
  startDate: string;
}

interface OrderSummaryProps {
  bookingDetails: BookingDetails;
}

const OrderSummary: React.FC<OrderSummaryProps> = ({ bookingDetails }) => (
  <div className="bg-white p-6 shadow-md rounded-lg h-fit">
    <h2 className="text-xl font-semibold mb-4">Review Order Details</h2>
    <div className="flex items-start mt-4">
      <Image 
        src="/villa-placeholder.svg" 
        alt="Property" 
        width={128}
        height={128}
        className="w-32 h-32 object-cover rounded-md flex-shrink-0" 
      />
      <div className="ml-4 flex-1">
        <h3 className="text-lg font-semibold text-gray-900">{bookingDetails.propertyName}</h3>
        <div className="flex items-center mt-1">
          <span className="text-yellow-400">★</span>
          <p className="text-sm text-gray-600 ml-1">4.76 (345 reviews)</p>
        </div>
        <p className="text-sm text-gray-600 mt-2">{bookingDetails.startDate} • {bookingDetails.totalNights} Nights</p>
      </div>
    </div>

    {/* Price Breakdown */}
    <div className="mt-6 pt-6 border-t border-gray-200">
      <div className="flex justify-between py-2">
        <p className="text-gray-700">Booking Fee</p>
        <p className="text-gray-900">${bookingDetails.bookingFee}</p>
      </div>
      <div className="flex justify-between py-2">
        <p className="text-gray-700">Subtotal</p>
        <p className="text-gray-900">${bookingDetails.price}</p>
      </div>
      <div className="flex justify-between py-3 mt-2 pt-3 border-t border-gray-200 font-semibold text-lg">
        <p className="text-gray-900">Grand Total</p>
        <p className="text-gray-900">${bookingDetails.bookingFee + bookingDetails.price}</p>
      </div>
    </div>
  </div>
);

export default OrderSummary;
