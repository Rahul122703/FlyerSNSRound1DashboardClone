import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from "recharts";

const lineData = [
  { name: "10 AM", value: 40 },
  { name: "11 AM", value: 65 },
  { name: "12 PM", value: 30 },
  { name: "01 PM", value: 80 },
  { name: "02 PM", value: 55 },
  { name: "03 PM", value: 70 },
];

const VerticalChartsContainer = () => {
  return (
    <div className="rounded-xl bg-white p-4 shadow-sm space-y-5 border border-none w-full">
      <div className="border border-none">
        <h3 className="mb-6 text-sm font-semibold ">Lorem Ipsum</h3>
      </div>
      <div className="flex rounded-full bg-gray-100 p-1 border border-none">
        <button className="flex-1 rounded-full py-1.5 text-xs text-gray-500 border border-none">
          All-in
        </button>
        <button className="flex-1 rounded-full bg-emerald-600 py-1.5 text-xs font-semibold text-white border border-none">
          Dolor Sit Amet
        </button>
      </div>

      <div className="border border-none">
        <h3 className="text-sm font-semibold text-gray-700">Dolor Sit Amet</h3>
      </div>

      <div className="rounded-lg bg-gray-50 p-3 border border-none">
        <p className="text-xs text-gray-400 mb-2">In this week</p>

        <div className="flex justify-between text-center border border-none">
          <div className="border border-none">
            <p className="text-base font-semibold text-emerald-700">230</p>
            <p className="text-xs text-gray-400">Sold out</p>
          </div>

          <div className="border border-none">
            <p className="text-base font-semibold text-emerald-700">2</p>
            <p className="text-xs text-gray-400">Refund</p>
          </div>

          <div className="border border-none">
            <p className="text-base font-semibold text-emerald-700">1500</p>
            <p className="text-xs text-gray-400">Stock</p>
          </div>
        </div>
      </div>

      <div className="h-28 border border-none">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={lineData}>
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: "#9CA3AF" }}
            />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#2F7D6D"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="flex gap-3 border border-none">
        <button className="flex-1 rounded-full py-1.5 text-xs text-gray-500 border border-none">
          Yearly
        </button>
        <button className="flex-1 rounded-full bg-emerald-100 py-1.5 text-xs font-semibold text-emerald-700 border border-none">
          Monthly
        </button>
      </div>

      <div className="rounded-lg bg-gray-50 p-3 border border-none">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">
          Lorem Ipsum
        </h3>

        <div className="grid grid-cols-2 gap-5 border border-none">
          <div className="border border-none">
            <p className="text-xs font-semibold text-gray-600 mb-1.5">
              Top Products
            </p>
            <ol className="space-y-1 text-xs text-gray-500">
              <li>1. Lorem Ipsum</li>
              <li>2. Lorem Ipsum</li>
              <li>3. Lorem Ipsum</li>
            </ol>
          </div>

          <div className="border border-none">
            <p className="text-xs font-semibold text-gray-600 mb-1.5">
              Top Buyer
            </p>
            <ol className="space-y-1 text-xs text-gray-500">
              <li>1. Lorem Ipsum</li>
              <li>2. Lorem Ipsum</li>
              <li>3. Lorem Ipsum</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerticalChartsContainer;
