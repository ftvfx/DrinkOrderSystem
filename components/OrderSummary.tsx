
import React, { useMemo } from 'react';
import type { Order, OrderSummaryItem } from '../types';
import { ListIcon } from './Icons';

interface OrderSummaryProps {
  orders: Order[];
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({ orders }) => {
  const { summary, grandTotal } = useMemo(() => {
    const summaryMap = new Map<string, OrderSummaryItem>();

    orders.forEach(order => {
      const toppingsString = order.toppings.map(t => t.name).sort().join(', ');
      const options = `${order.sweetness}, ${order.iceLevel}${toppingsString ? `, ${toppingsString}` : ''}`;
      const key = `${order.drink.name}|${options}`;

      if (summaryMap.has(key)) {
        const existing = summaryMap.get(key)!;
        existing.quantity += 1;
        existing.subtotal += order.totalPrice;
      } else {
        summaryMap.set(key, {
          drinkName: order.drink.name,
          options,
          quantity: 1,
          pricePerItem: order.totalPrice,
          subtotal: order.totalPrice,
        });
      }
    });

    const summary = Array.from(summaryMap.values()).sort((a,b) => b.quantity - a.quantity);
    const grandTotal = summary.reduce((total, item) => total + item.subtotal, 0);

    return { summary, grandTotal };
  }, [orders]);

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
        <ListIcon className="w-6 h-6 mr-3 text-red-500" />
        訂單統計總表
      </h2>
      {orders.length === 0 ? (
        <p className="text-gray-500">沒有任何訂單。</p>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-500">
              <thead className="text-xs text-gray-700 uppercase bg-gray-100">
                <tr>
                  <th scope="col" className="px-6 py-3">品項</th>
                  <th scope="col" className="px-6 py-3">客製選項</th>
                  <th scope="col" className="px-6 py-3 text-center">數量</th>
                  <th scope="col" className="px-6 py-3 text-right">小計</th>
                </tr>
              </thead>
              <tbody>
                {summary.map((item, index) => (
                  <tr key={index} className="bg-white border-b hover:bg-gray-50">
                    <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                      {item.drinkName}
                    </th>
                    <td className="px-6 py-4">{item.options}</td>
                    <td className="px-6 py-4 text-center">{item.quantity}</td>
                    <td className="px-6 py-4 text-right">${item.subtotal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 text-right">
            <p className="text-2xl font-bold text-gray-800">
              總計金額: <span className="text-red-600 ml-2">${grandTotal}</span>
            </p>
          </div>
        </>
      )}
    </div>
  );
};
