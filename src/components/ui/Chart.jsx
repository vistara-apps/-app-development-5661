import React from 'react'
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const Chart = ({ data, type = 'line', height = 300 }) => {
  const colors = ['hsl(221, 83%, 51%)', 'hsl(17, 98%, 54%)', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6']

  const renderLineChart = () => (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey={data[0]?.month ? 'month' : Object.keys(data[0])[0]} />
        <YAxis />
        <Tooltip />
        <Legend />
        {Object.keys(data[0] || {}).filter(key => key !== 'month' && key !== Object.keys(data[0])[0]).map((key, index) => (
          <Line 
            key={key}
            type="monotone" 
            dataKey={key} 
            stroke={colors[index]} 
            strokeWidth={2}
            dot={{ fill: colors[index], r: 4 }}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  )

  const renderBarChart = () => (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey={data[0]?.month ? 'month' : Object.keys(data[0])[0]} />
        <YAxis />
        <Tooltip />
        <Legend />
        {Object.keys(data[0] || {}).filter(key => key !== 'month' && key !== Object.keys(data[0])[0]).map((key, index) => (
          <Bar key={key} dataKey={key} fill={colors[index]} />
        ))}
      </BarChart>
    </ResponsiveContainer>
  )

  const renderPieChart = () => (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  )

  switch (type) {
    case 'line':
      return renderLineChart()
    case 'bar':
      return renderBarChart()
    case 'pie':
      return renderPieChart()
    default:
      return renderLineChart()
  }
}

export default Chart