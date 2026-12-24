/** Bảng danh sách trong trang quản trị, cuộn ngang trên màn hình hẹp. `children` là các hàng `<tr>`. */
export const DataTable = ({ headers, children }: { headers: string[]; children: React.ReactNode }) => (
  <div className="overflow-x-auto">
    <table className="w-full min-w-160 text-left text-sm">
      <thead className="border-b border-border text-muted">
        <tr>
          {headers.map((h) => (
            <th key={h} scope="col" className="py-2 pr-4 font-medium">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  </div>
);
