import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Award, TrendingUp, Users, BookOpen, Target, Star, Sparkles, Download, Search } from "lucide-react";
import { useState, useMemo } from "react";

const EmployeeAvatar = ({ name, initials }: { name: string; initials: string }) => {
  const colors = [
    "from-blue-500 to-blue-600",
    "from-purple-500 to-purple-600",
    "from-pink-500 to-pink-600",
    "from-green-500 to-green-600",
    "from-orange-500 to-orange-600",
  ];
  const colorIndex = initials.charCodeAt(0) % colors.length;
  const bgColor = colors[colorIndex];

  return (
    <div
      className={`w-10 h-10 rounded-full bg-gradient-to-br ${bgColor} flex items-center justify-center text-white font-bold text-sm cursor-pointer hover:scale-110 transition-transform duration-200 shadow-md`}
      title={name}
    >
      {initials}
    </div>
  );
};

const EmployeeStats = () => {
  const [selectedDepartment, setSelectedDepartment] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Sample data for charts
  const performanceData = [
    { name: "Tuần 1", điểm: 78, mục_tiêu: 85 },
    { name: "Tuần 2", điểm: 82, mục_tiêu: 85 },
    { name: "Tuần 3", điểm: 85, mục_tiêu: 85 },
    { name: "Tuần 4", điểm: 88, mục_tiêu: 85 },
    { name: "Tuần 5", điểm: 90, mục_tiêu: 85 },
  ];

  const skillData = [
    { name: "Kỹ năng giao tiếp", value: 85 },
    { name: "Quản lý thời gian", value: 78 },
    { name: "Giải quyết vấn đề", value: 82 },
    { name: "Kỹ năng kỹ thuật", value: 88 },
    { name: "Làm việc nhóm", value: 90 },
  ];

  const competencyData = [
    { name: "Xuất sắc", value: 25, color: "#0067ff" },
    { name: "Tốt", value: 45, color: "#4a90e2" },
    { name: "Trung bình", value: 22, color: "#7bb3f0" },
    { name: "Cần cải thiện", value: 8, color: "#c0d0ff" },
  ];

  const departmentStats = [
    { name: "Logistics", employees: 45, avgScore: 82, completion: 88 },
    { name: "IT", employees: 32, avgScore: 85, completion: 92 },
    { name: "Quản lý", employees: 28, avgScore: 88, completion: 95 },
    { name: "Bán hàng", employees: 38, avgScore: 80, completion: 85 },
  ];

  // Extended employee rankings for top performers
  const topPerformers = [
    { rank: 1, name: "Nguyễn Văn A", score: 95, department: "IT", status: "Xuất sắc", joinDate: "2024-01-15" },
    { rank: 2, name: "Trần Thị B", score: 92, department: "Logistics", status: "Xuất sắc", joinDate: "2024-01-20" },
    { rank: 3, name: "Phạm Văn C", score: 90, department: "Quản lý", status: "Xuất sắc", joinDate: "2024-02-01" },
    { rank: 4, name: "Lê Thị D", score: 88, department: "Bán hàng", status: "Tốt", joinDate: "2024-02-10" },
    { rank: 5, name: "Đỗ Văn E", score: 86, department: "IT", status: "Tốt", joinDate: "2024-02-15" },
  ];

  // All trainees data
  const allTrainees = [
    { id: 1, name: "Nguyễn Văn A", score: 95, department: "IT", status: "Xuất sắc", joinDate: "2024-01-15", completion: 100 },
    { id: 2, name: "Trần Thị B", score: 92, department: "Logistics", status: "Xuất sắc", joinDate: "2024-01-20", completion: 95 },
    { id: 3, name: "Phạm Văn C", score: 90, department: "Quản lý", status: "Xuất sắc", joinDate: "2024-02-01", completion: 92 },
    { id: 4, name: "Lê Thị D", score: 88, department: "Bán hàng", status: "Tốt", joinDate: "2024-02-10", completion: 90 },
    { id: 5, name: "Đỗ Văn E", score: 86, department: "IT", status: "Tốt", joinDate: "2024-02-15", completion: 88 },
    { id: 6, name: "Võ Văn F", score: 84, department: "Logistics", status: "Tốt", joinDate: "2024-02-20", completion: 85 },
    { id: 7, name: "Hoàng Thị G", score: 82, department: "Quản lý", status: "Tốt", joinDate: "2024-03-01", completion: 83 },
    { id: 8, name: "Bùi Văn H", score: 80, department: "Bán hàng", status: "Tốt", joinDate: "2024-03-05", completion: 82 },
    { id: 9, name: "Dương Thị I", score: 78, department: "IT", status: "Trung bình", joinDate: "2024-03-10", completion: 80 },
    { id: 10, name: "Gia Văn J", score: 75, department: "Logistics", status: "Trung bình", joinDate: "2024-03-15", completion: 78 },
    { id: 11, name: "Khánh Thị K", score: 72, department: "Quản lý", status: "Trung bình", joinDate: "2024-03-20", completion: 75 },
    { id: 12, name: "Lợi Văn L", score: 70, department: "Bán hàng", status: "Trung bình", joinDate: "2024-03-25", completion: 72 },
    { id: 13, name: "Minh Thị M", score: 68, department: "IT", status: "Cần cải thiện", joinDate: "2024-04-01", completion: 65 },
    { id: 14, name: "Nam Văn N", score: 65, department: "Logistics", status: "Cần cải thiện", joinDate: "2024-04-05", completion: 62 },
  ];

  // Filter and search employees
  const filteredTrainees = useMemo(() => {
    return allTrainees.filter(emp => {
      const matchesDept = selectedDepartment === "all" || emp.department === selectedDepartment;
      const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesDept && matchesSearch;
    });
  }, [selectedDepartment, searchTerm]);

  // Export to CSV function
  const exportToExcel = () => {
    const headers = ["STT", "Họ tên", "Phòng ban", "Điểm", "Đánh giá", "Ngày vào làm", "Hoàn thành (%)"];
    const rows = filteredTrainees.map(emp => [
      emp.id,
      emp.name,
      emp.department,
      emp.score,
      emp.status,
      emp.joinDate,
      emp.completion,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map(row => row.join(",")),
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);

    link.setAttribute("href", url);
    link.setAttribute("download", `employee_stats_${new Date().toISOString().split("T")[0]}.csv`);
    link.style.visibility = "hidden";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const StatCard = ({ icon: Icon, label, value, unit, bgColor }: any) => (
    <div
      className="bg-white rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 p-6 border-l-4 overflow-hidden group relative"
      style={{ borderColor: bgColor }}
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300"
        style={{ backgroundColor: bgColor }}
      ></div>

      <div className="flex items-center justify-between relative z-10">
        <div>
          <p className="text-gray-600 text-sm font-medium">{label}</p>
          <p className="text-3xl font-bold mt-2 text-gray-900">
            {value}
            <span className="text-lg text-gray-500 ml-1">{unit}</span>
          </p>
        </div>
        <div
          className="p-3 rounded-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-12"
          style={{ backgroundColor: bgColor + "20" }}
        >
          <Icon className="w-8 h-8 transition-all duration-300" style={{ color: bgColor }} />
        </div>
      </div>
    </div>
  );

  return (
    <div
      className="min-h-screen bg-fixed bg-cover bg-center py-8 px-4 sm:px-6 lg:px-8 relative"
      style={{
        backgroundImage:
          "url('https://cehsoft.com/wp-content/uploads/2024/10/Cehsoft-Recruitment-Sector-Logistics.jpg')",
        backgroundColor: "rgb(240, 245, 255)",
      }}
    >
      <div className="absolute inset-0 bg-white/85 backdrop-blur-sm"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-12 animate-fade-in">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="w-8 h-8 text-primary animate-pulse" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-blue-700 bg-clip-text text-transparent">
              Thống kê và Đánh giá Nhân viên Học việc
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            Phân tích hiệu suất học tập và phát triển kỹ năng của nhân viên tập sự
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <StatCard
            icon={Users}
            label="Tổng nhân viên học việc"
            value={143}
            unit="người"
            bgColor="#0067ff"
          />
          <StatCard
            icon={TrendingUp}
            label="Điểm trung bình"
            value={84}
            unit="%"
            bgColor="#10b981"
          />
          <StatCard
            icon={BookOpen}
            label="Hoàn thành khóa học"
            value={89}
            unit="%"
            bgColor="#f59e0b"
          />
          <StatCard
            icon={Award}
            label="Đạt kỳ vọng"
            value={78}
            unit="%"
            bgColor="#8b5cf6"
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 group border border-blue-50 hover:border-primary">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2 group-hover:text-primary transition-colors duration-300">
              <TrendingUp className="w-5 h-5 text-primary animate-bounce" />
              Xu hướng hiệu suất
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="điểm"
                  stroke="#0067ff"
                  strokeWidth={3}
                  dot={{ fill: "#0067ff", r: 5 }}
                  activeDot={{ r: 7 }}
                  name="Điểm thực tế"
                />
                <Line
                  type="monotone"
                  dataKey="mục_tiêu"
                  stroke="#d1d5db"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  name="Mục tiêu"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 group border border-purple-50 hover:border-primary">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2 group-hover:text-primary transition-colors duration-300">
              <Star className="w-5 h-5 text-primary animate-spin" style={{ animationDuration: "3s" }} />
              Đánh giá kỹ năng
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={skillData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="value" fill="#0067ff" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Competency & Department Analysis */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 group border border-orange-50 hover:border-primary">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2 group-hover:text-primary transition-colors duration-300">
              <Target className="w-5 h-5 text-primary" />
              Phân bố năng lực
            </h2>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={competencyData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {competencyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-6 space-y-2">
              {competencyData.map((item, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    ></div>
                    <span className="text-gray-700">{item.name}</span>
                  </div>
                  <span className="font-semibold text-gray-900">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 group border border-green-50 hover:border-primary">
            <h2 className="text-xl font-bold text-gray-900 mb-6 group-hover:text-primary transition-colors duration-300">Phân tích theo phòng ban</h2>
            <div className="space-y-4">
              {departmentStats.map((dept, index) => (
                <div key={index} className="border-b border-gray-200 pb-4 last:border-b-0">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-gray-900">{dept.name}</h3>
                    <span className="text-sm bg-blue-50 text-primary px-3 py-1 rounded-full font-medium">
                      {dept.employees} nhân viên
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Điểm trung bình</p>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full transition-all"
                          style={{ width: `${dept.avgScore}%` }}
                        ></div>
                      </div>
                      <p className="text-sm font-semibold text-gray-900 mt-1">{dept.avgScore}%</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Hoàn thành khóa học</p>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-500 h-2 rounded-full transition-all"
                          style={{ width: `${dept.completion}%` }}
                        ></div>
                      </div>
                      <p className="text-sm font-semibold text-gray-900 mt-1">{dept.completion}%</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* TOP PERFORMERS - PROMINENT SECTION */}
        <div className="mb-12 group">
          <div className="relative">
            {/* Animated background glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-primary via-blue-600 to-primary rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>

            <div className="relative bg-gradient-to-br from-primary via-blue-600 to-blue-700 rounded-2xl shadow-2xl overflow-hidden group-hover:shadow-3xl transition-shadow duration-300">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -ml-48 -mb-48"></div>

              <div className="relative z-10 p-10">
                <div className="flex items-center justify-between mb-10">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-white/20 rounded-lg">
                      <Award className="w-8 h-8 text-white animate-bounce" />
                    </div>
                    <div>
                      <h2 className="text-4xl font-bold text-white">Top Nhân viên Xuất sắc</h2>
                      <p className="text-blue-100 text-sm mt-1">Những nhân viên xuất sắc nhất trong đợt học việc</p>
                    </div>
                  </div>
                  <div className="text-6xl font-bold text-white/20">⭐</div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                  {topPerformers.slice(0, 5).map((performer) => (
                    <div
                      key={performer.rank}
                      className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/20 hover:scale-105 transition-all duration-300 group/card"
                    >
                      {/* Rank badge */}
                      <div className="absolute -top-3 -right-3 w-10 h-10 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-full flex items-center justify-center font-bold text-white shadow-lg group-hover/card:scale-110 transition-transform">
                        {performer.rank}
                      </div>

                      <div className="text-center">
                        <EmployeeAvatar
                          name={performer.name}
                          initials={performer.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        />
                        <h3 className="text-white font-bold text-lg mt-4 group-hover/card:text-yellow-300 transition-colors">
                          {performer.name}
                        </h3>
                        <p className="text-blue-100 text-sm">{performer.department}</p>

                        <div className="mt-4 bg-white/10 rounded-lg p-3">
                          <p className="text-blue-100 text-xs mb-1">Điểm</p>
                          <p className="text-3xl font-bold text-yellow-300 group-hover/card:scale-110 transition-transform">
                            {performer.score}%
                          </p>
                        </div>

                        <div className="mt-3 flex justify-center">
                          <span
                            className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold text-white"
                            style={{
                              backgroundColor: performer.status === "Xuất sắc" ? "#fbbf24" : "#60a5fa",
                            }}
                          >
                            {performer.status === "Xuất sắc" ? "⭐ " : ""}
                            {performer.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ALL TRAINEES SECTION */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-blue-50 hover:shadow-xl transition-shadow duration-300">
          <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-primary/10 to-transparent">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2 mb-4">
              <Users className="w-6 h-6 text-primary animate-pulse" />
              Danh sách tất cả nhân viên học việc
            </h2>

            {/* Filters and Export */}
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Tìm kiếm tên nhân viên..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                />
              </div>

              {/* Department Filter */}
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
              >
                <option value="all">Tất cả phòng ban</option>
                {departmentStats.map((dept) => (
                  <option key={dept.name} value={dept.name}>
                    {dept.name}
                  </option>
                ))}
              </select>

              {/* Export Button */}
              <button
                onClick={exportToExcel}
                className="bg-gradient-to-r from-primary to-blue-700 hover:from-blue-700 hover:to-primary text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2 transition-all hover:shadow-lg hover:scale-105 duration-300"
              >
                <Download className="w-5 h-5" />
                Xuất Excel
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-primary/10 to-transparent border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">STT</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Họ tên</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Phòng ban</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Điểm</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Đánh giá</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Ngày vào</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Hoàn thành</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredTrainees.map((employee) => (
                  <tr
                    key={employee.id}
                    className="hover:bg-gradient-to-r hover:from-primary/5 hover:to-transparent transition-all duration-300 group"
                  >
                    <td className="px-6 py-4">
                      <span className="font-semibold text-gray-900">{employee.id}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <EmployeeAvatar
                          name={employee.name}
                          initials={employee.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        />
                        <p className="font-semibold text-gray-900 group-hover:text-primary transition-colors duration-300">
                          {employee.name}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-600">{employee.department}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-primary h-2 rounded-full"
                            style={{ width: `${employee.score}%` }}
                          ></div>
                        </div>
                        <span className="font-semibold text-gray-900 w-10">{employee.score}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium"
                        style={{
                          backgroundColor: employee.status === "Xuất sắc" ? "#dbeafe" : employee.status === "Tốt" ? "#dcfce7" : employee.status === "Trung bình" ? "#fef3c7" : "#fee2e2",
                          color: employee.status === "Xuất sắc" ? "#0067ff" : employee.status === "Tốt" ? "#059669" : employee.status === "Trung bình" ? "#d97706" : "#dc2626",
                        }}
                      >
                        {employee.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-600">{employee.joinDate}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-green-500 h-2 rounded-full"
                            style={{ width: `${employee.completion}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-semibold text-gray-900">{employee.completion}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredTrainees.length === 0 && (
            <div className="text-center py-12">
              <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 font-medium">Không tìm thấy nhân viên phù hợp</p>
            </div>
          )}
        </div>

        {/* Summary Section */}
        <div className="mt-12 bg-gradient-to-r from-primary via-blue-600 to-blue-700 rounded-xl shadow-2xl p-8 text-white relative overflow-hidden group hover:shadow-3xl transition-shadow duration-300">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl group-hover:blur-2xl transition-all duration-500 -mr-48 -mt-48"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl group-hover:blur-2xl transition-all duration-500 -ml-48 -mb-48"></div>

          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
              <Sparkles className="w-8 h-8 animate-spin" style={{ animationDuration: "3s" }} />
              Tóm tắt báo cáo
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 group/card">
                <p className="text-blue-100 text-sm mb-2 group-hover/card:text-white transition-colors">
                  Đánh giá chung
                </p>
                <p className="text-5xl font-bold group-hover/card:scale-110 transition-transform duration-300">
                  4.2/5.0
                </p>
                <p className="text-blue-100 text-sm mt-2 group-hover/card:text-white transition-colors">
                  Xuất sắc
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 group/card">
                <p className="text-blue-100 text-sm mb-2 group-hover/card:text-white transition-colors">
                  Tốc độ tiến bộ
                </p>
                <p className="text-5xl font-bold text-green-300 group-hover/card:scale-110 transition-transform duration-300">
                  +12%
                </p>
                <p className="text-blue-100 text-sm mt-2 group-hover/card:text-white transition-colors">
                  Tăng từ kỳ trước
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 group/card">
                <p className="text-blue-100 text-sm mb-2 group-hover/card:text-white transition-colors">
                  Mục tiêu hạn chế
                </p>
                <p className="text-5xl font-bold text-orange-300 group-hover/card:scale-110 transition-transform duration-300">
                  8
                </p>
                <p className="text-blue-100 text-sm mt-2 group-hover/card:text-white transition-colors">
                  Nhân viên cần hỗ trợ
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeStats;
