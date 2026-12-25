import {
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'

interface ExpenseChartProps {
  type: string
  data: any[]
}

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6']

export default function ExpenseChart({ type, data }: ExpenseChartProps) {
  if (!data || data.length === 0) {
    return <div className="p-4 text-xs text-slate-500 text-center">No data available for chart</div>
  }

  const commonProps = {
    margin: { top: 10, right: 10, left: -20, bottom: 0 }
  }

  const renderXAxis = () => (
    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
  )
  
  const renderYAxis = () => (
    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
  )

  const renderTooltip = () => (
    <Tooltip 
      cursor={{ fill: '#f8fafc', stroke: '#cbd5e1' }}
      contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
    />
  )

  const renderGrid = () => (
    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
  )

  let ChartComponent = null

  if (type === 'pie' || type === 'expense-pie-chart') {
    return (
      <div className="w-full h-64 mt-3 bg-white p-3 rounded-xl border border-slate-100 flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
              nameKey="name"
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              labelLine={true}
              stroke="none"
            >
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            {renderTooltip()}
          </PieChart>
        </ResponsiveContainer>
      </div>
    )
  }

  return (
    <div className="w-full h-64 mt-3 bg-white p-3 rounded-xl border border-slate-100">
      <ResponsiveContainer width="100%" height="100%">
        {(() => {
          if (type === 'line') {
            return (
              <LineChart data={data} {...commonProps}>
                {renderGrid()}
                {renderXAxis()}
                {renderYAxis()}
                {renderTooltip()}
                <Line type="monotone" dataKey="value" stroke="#0f172a" strokeWidth={2} dot={{ r: 4, fill: '#0f172a' }} activeDot={{ r: 6 }} />
              </LineChart>
            )
          }
          if (type === 'area') {
            return (
              <AreaChart data={data} {...commonProps}>
                {renderGrid()}
                {renderXAxis()}
                {renderYAxis()}
                {renderTooltip()}
                <Area type="monotone" dataKey="value" stroke="#0f172a" fill="#0f172a" fillOpacity={0.1} />
              </AreaChart>
            )
          }
          // Default to bar chart for 'bar', 'expense-bar-chart', or unknown types
          return (
            <BarChart data={data} {...commonProps}>
              {renderGrid()}
              {renderXAxis()}
              {renderYAxis()}
              {renderTooltip()}
              <Bar dataKey="value" fill="#0f172a" radius={[4, 4, 0, 0]} barSize={32} />
            </BarChart>
          )
        })()}
      </ResponsiveContainer>
    </div>
  )
}
