import React, { type FC } from 'react'
import type { IData } from '../types/DataInterface'

interface Props {
  formData: IData[];
}

const Student: FC<Props> = ({ formData }) => {
  return (
    <div className="overflow-x-auto mt-10 mx-auto max-w-6xl px-4">
      <div className="shadow-md rounded-lg border border-gray-200">
        <table className="w-full table-auto text-sm">
          <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white uppercase tracking-wide">
            <tr>
              <th className="px-4 py-2 text-left">№</th>
              <th className="px-4 py-2 text-left">Fullname</th>
              <th className="px-4 py-2 text-left">Email</th>
              <th className="px-4 py-2 text-left">Age</th>
              <th className="px-4 py-2 text-left">Phone number</th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {formData.length ? (
              formData.map((item, i) => (
                <tr
                  key={item.id}
                  className="border-b border-gray-100 hover:bg-indigo-50 transition-colors"
                >
                  <td className="px-4 py-3 font-semibold text-gray-700">{i + 1}</td>
                  <td className="px-4 py-3 font-medium text-gray-800">{item.fullname}</td>
                  <td className="px-4 py-3 text-gray-600">{item.email}</td>
                  <td className="px-4 py-3 text-gray-600">{item.age}</td>
                  <td className="px-4 py-3 text-gray-600">{item.number}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-6 text-center text-gray-400 italic"
                >
                  No data found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default React.memo(Student);
