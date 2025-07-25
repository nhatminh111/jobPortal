"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts"
import { Users, Briefcase, FileText, DollarSign, TrendingUp, TrendingDown } from "lucide-react"
import { Text } from 'recharts';

// Mock statistics data
const userGrowthData = [
  { name: "Jan", users: 0 },
  { name: "Feb", users: 0 },
  { name: "Mar", users: 0 },
  { name: "Apr", users: 0 },
  { name: "May", users: 0 },
  { name: "Jun", users: 10 },
  { name: "Jul", users: 100 },
]

const jobPostsData = [
  { name: "Jan", jobs: 0 },
  { name: "Feb", jobs: 0 },
  { name: "Mar", jobs: 0 },
  { name: "Apr", jobs: 0},
  { name: "May", jobs: 0 },
  { name: "Jun", jobs: 10 },
  { name: "Jul", jobs: 30 },
]

const applicationData = [
  { name: "Jan", applications: 0 },
  { name: "Feb", applications: 0 },
  { name: "Mar", applications: 0 },
  { name: "Apr", applications: 0 },
  { name: "May", applications: 0 },
  { name: "Jun", applications: 100 },
  { name: "Jul", applications: 300 },
]

const categoryDistributionData = [
  { name: "Editor", value: 8 },
  { name: "Marketing Intern", value: 7 },
  { name: "Marketing Executive", value: 6 },
  { name: "Content Creator", value: 10 },
  { name: "Content Writer", value: 9 },
  { name: "Other", value: 40 },
]

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884d8", "#82ca9d", "#ffc658", "#8dd1e1"]

const revenueData = [
  { name: "Jan", revenue: 0 },
  { name: "Feb", revenue: 0 },
  { name: "Mar", revenue: 0 },
  { name: "Apr", revenue: 0 },
  { name: "May", revenue: 0 },
  { name: "Jun", revenue: 5 },
  { name: "Jul", revenue: 5 },
]

// Thêm type cho props của renderCustomizedLabel
interface PieLabelProps {
  cx: number;
  cy: number;
  midAngle: number;
  innerRadius: number;
  outerRadius: number;
  percent: number;
  index: number;
  name: string;
}

function renderCustomizedLabel({ cx, cy, midAngle, innerRadius, outerRadius, percent, index, name }: PieLabelProps) {
  const RADIAN = Math.PI / 180;
  const radius = outerRadius + 24;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="#333" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central" fontSize={13}>
      {`${name}: ${(percent * 100).toFixed(0)}%`}
    </text>
  );
}

// Thêm hàm tính phần trăm cho legend
function getPercent(value: number, total: number) {
  return ((value / total) * 100).toFixed(0);
}

export default function AdminStatisticsTab() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Total Users</p>
                <h3 className="text-2xl font-bold mt-1">110</h3>
                <div className="flex items-center mt-1 text-xs text-green-600">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  <span>+5% from last month</span>
                </div>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Active Jobs</p>
                <h3 className="text-2xl font-bold mt-1">40</h3>
                <div className="flex items-center mt-1 text-xs text-green-600">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  <span>+10% from last month</span>
                </div>
              </div>
              <div className="bg-teal-100 p-3 rounded-full">
                <Briefcase className="h-6 w-6 text-teal-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Applications</p>
                <h3 className="text-2xl font-bold mt-1">400</h3>
                <div className="flex items-center mt-1 text-xs text-green-600">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  <span>+15% from last month</span>
                </div>
              </div>
              <div className="bg-purple-100 p-3 rounded-full">
                <FileText className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Revenue</p>
                <h3 className="text-2xl font-bold mt-1">$10</h3>
                <div className="flex items-center mt-1 text-xs text-red-600">
                  <TrendingDown className="h-3 w-3 mr-1" />
                  <span>-3% from last month</span>
                </div>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>User Growth</CardTitle>
            <CardDescription>Number of job seekers and recruiters joining the platform over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={userGrowthData}
                  margin={{
                    top: 5,
                    right: 30,
                    left: 20,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="users"
                    stackId="1"
                    stroke="#14b8a6"
                    fill="#14b8a6"
                    name="Users"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Job Postings</CardTitle>
            <CardDescription>Number of jobs posted on the platform over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={jobPostsData}
                  margin={{
                    top: 5,
                    right: 30,
                    left: 20,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="jobs" fill="#14b8a6" name="Jobs Posted" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Applications Submitted</CardTitle>
            <CardDescription>Number of job applications submitted over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={applicationData}
                  margin={{
                    top: 5,
                    right: 30,
                    left: 20,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="applications" stroke="#14b8a6" activeDot={{ r: 8 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Job Categories</CardTitle>
            <CardDescription>Distribution of jobs by category</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80 flex flex-row items-center justify-center">
              <ResponsiveContainer width={200} height={200}>
                <PieChart>
                  <Pie
                    data={categoryDistributionData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={false}
                    outerRadius={90}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="ml-6 flex flex-col gap-2">
                {categoryDistributionData.map((entry, index) => (
                  <div key={entry.name} className="flex items-center gap-2">
                    <span style={{ width: 14, height: 14, background: COLORS[index % COLORS.length], display: 'inline-block', borderRadius: 3 }} />
                    <span className="text-sm font-medium">{entry.name}</span>
                    <span className="text-xs text-gray-500">{getPercent(entry.value, categoryDistributionData.reduce((a, b) => a + b.value, 0))}%</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Revenue Overview</CardTitle>
          <CardDescription>
            Monthly revenue generated from premium job postings and recruiter subscriptions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={revenueData}
                margin={{
                  top: 10,
                  right: 30,
                  left: 0,
                  bottom: 0,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value}`, "Revenue"]} />
                <Area type="monotone" dataKey="revenue" stroke="#14b8a6" fill="#14b8a6" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
