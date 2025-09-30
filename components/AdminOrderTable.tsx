
import React from 'react';
import type { Order } from '../types';

interface AdminOrderTableProps {
  orders: Order[];
}

export const AdminOrderTable: React.FC<AdminOrderTableProps> = ({ orders }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left text-gray-500">
        <thead className="text-xs text-gray-700 uppercase bg-gray-100">
          <tr>
            <th scope="col" className="px-6 py-3">姓名</th>
            <th scope="col" className="px-6 py-3">飲料</th>
            <th scope="col" className="px-6 py-3">客製選項</th>
            <th scope="col" className="px-6 py-3 text-right">總價</th>
            <th scope="col" className="px-6 py-3">訂購時間</th>
          </tr>
        </thead>
        <tbody>
          {orders.length === 0 ? (
            <tr>
              <td colSpan={5} className="text-center text-gray-500 py-16">
                目前沒有任何訂單。
              </td>
            </tr>
          ) : (
            orders.slice().sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).map(order => (
              <tr key={order.id} className="bg-white border-b hover:bg-gray-50">
                <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                  {order.studentName}
                </th>
                <td className="px-6 py-4">{order.drink.name}</td>
                <td className="px-6 py-4">
                  {order.sweetness}, {order.iceLevel}
                  {order.toppings.length > 0 && `, ${order.toppings.map(t => t.name).join(', ')}`}
                </td>
                <td className="px-6 py-4 text-right">${order.totalPrice}</td>
                <td className="px-6 py-4">{new Date(order.timestamp).toLocaleString()}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};