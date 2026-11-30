'use client'

import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, XAxis, YAxis } from 'recharts'
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'
import { STAGES } from '@/lib/constants'
import type { Opportunity } from '@/lib/types'

const countConfig = { count: { label: 'Count', color: 'var(--chart-1)' } } satisfies ChartConfig

export function PipelineChart({ opportunities }: { opportunities: Opportunity[] }) {
  const data = STAGES.map((stage) => ({ stage, count: opportunities.filter((o) => o.stage === stage).length }))
  return (
    <ChartContainer config={countConfig} className="mt-4 h-64 w-full">
      <BarChart data={data} margin={{ left: -20, right: 8 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="stage" tickLine={false} axisLine={false} tickMargin={8} fontSize={11} interval={0} angle={-20} textAnchor="end" height={50} />
        <YAxis allowDecimals={false} tickLine={false} axisLine={false} fontSize={11} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="count" radius={6}>
          {data.map((d) => (
            <Cell key={d.stage} fill={d.stage === 'Converted' ? 'var(--chart-2)' : d.stage === 'Lost' ? 'var(--chart-5)' : 'var(--chart-1)'} />
          ))}
        </Bar>
      </BarChart>
    </ChartContainer>
  )
}

export function HorizontalBarChart({ data, label }: { data: { name: string; value: number }[]; label: string }) {
  const config = { value: { label, color: 'var(--chart-2)' } } satisfies ChartConfig
  return (
    <ChartContainer config={config} className="h-72 w-full">
      <BarChart data={data} layout="vertical" margin={{ left: 0, right: 16 }}>
        <CartesianGrid horizontal={false} />
        <XAxis type="number" allowDecimals={false} tickLine={false} axisLine={false} fontSize={11} />
        <YAxis type="category" dataKey="name" width={150} tickLine={false} axisLine={false} fontSize={11} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="value" fill="var(--color-value)" radius={4} />
      </BarChart>
    </ChartContainer>
  )
}

const PIE_COLORS = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)', 'var(--chart-5)']

export function DonutChart({ data }: { data: { name: string; value: number }[] }) {
  const config = Object.fromEntries(data.map((d, i) => [d.name, { label: d.name, color: PIE_COLORS[i % PIE_COLORS.length] }])) satisfies ChartConfig
  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row">
      <ChartContainer config={config} className="aspect-square h-48">
        <PieChart>
          <ChartTooltip content={<ChartTooltipContent hideLabel nameKey="name" />} />
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={50} strokeWidth={2}>
            {data.map((d, i) => (
              <Cell key={d.name} fill={PIE_COLORS[i % PIE_COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
      </ChartContainer>
      <ul className="flex flex-col gap-1.5 text-sm">
        {data.map((d, i) => (
          <li key={d.name} className="flex items-center gap-2">
            <span className="size-2.5 rounded-sm" style={{ background: PIE_COLORS[i % PIE_COLORS.length] }} aria-hidden="true" />
            <span className="text-muted-foreground">{d.name}</span>
            <span className="ml-auto pl-4 font-medium">{d.value}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
