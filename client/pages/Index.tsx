import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, Zap, Shield, Globe } from "lucide-react";

export default function Index() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center bg-fixed pt-32 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
        style={{
          backgroundImage:
            "url('https://cehsoft.com/wp-content/uploads/2024/10/Cehsoft-Recruitment-Sector-Logistics.jpg')",
          backgroundColor: "rgb(231, 246, 255)",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            {/* Left Column */}
            <div className="flex-1 text-white lg:pr-12">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8">
                GIẢI PHÁP QUẢN LÝ ĐIỀU HÀNH KHO BÃI CẢNG
              </h1>
              <p className="text-lg md:text-xl leading-relaxed mb-8 text-gray-100 max-w-2xl">
                Không chỉ cung cấp ứng dụng công nghệ: VTOS, Kho CFS, Thanh Lý
                Hải Quan Tự Động, Quản lý Hàng Hải, Vận Tải Bộ, Vận Tải Thuỷ…
                CEH phát triển nền tảng công nghệ hiện đại như ORC – Trí tuệ
                nhân tạo ứng dụng cho Smart-Gate, Tích hợp Eport/Smartport/VSL…
                các phiên bản Terminal, ICD, Depot.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <a
                  href="https://cehsoft.com/lien-he"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:shadow-xl flex items-center gap-2 w-full sm:w-auto justify-center"
                >
                  LIÊN HỆ
                  <ArrowRight className="w-5 h-5" />
                </a>
                <Link
                  to="/employee-stats"
                  className="border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-4 rounded-full font-bold text-lg transition-all hover:shadow-xl w-full sm:w-auto text-center"
                >
                  THỐNG KÊ NHÂN VIÊN
                </Link>
              </div>
            </div>

            {/* Right Column - Visual Element */}
            <div className="flex-1 hidden lg:flex justify-center items-center">
              <div className="w-full max-w-md aspect-square rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 bg-white/30 rounded-full flex items-center justify-center">
                    <Zap className="w-10 h-10 text-white" />
                  </div>
                  <p className="text-white font-semibold">Công nghệ AI hiện đại</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">
            Tính năng nổi bật
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white rounded-xl shadow-md hover:shadow-lg p-8 transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Hiệu suất cao</h3>
              <p className="text-gray-600">
                Hệ thống tối ưu hóa cho hiệu suất tối đa, xử lý hàng trăm giao
                dịch cùng lúc
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-xl shadow-md hover:shadow-lg p-8 transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Bảo mật</h3>
              <p className="text-gray-600">
                Các tiêu chuẩn bảo mật hàng đầu ngành với mã hóa end-to-end
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-xl shadow-md hover:shadow-lg p-8 transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Toàn cầu</h3>
              <p className="text-gray-600">
                Kết nối toàn cầu với hỗ trợ đa ngôn ngữ và múi giờ
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">
            Các giải pháp của CEH
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              "Hệ thống quản lý cảng (VTOS)",
              "Cảng điện tử (Eport)",
              "Quản lý vật tư cảng biển (EMMS)",
              "Cổng thông minh cảng biển (Smartgate)",
              "Quản lý sửa chữa container (M&R)",
              "Hải quan tự động (CAS)",
            ].map((solution, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-6 bg-blue-50 rounded-lg border border-blue-100 hover:border-primary transition-colors"
              >
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-900">{solution}</h3>
                  <p className="text-gray-600 text-sm mt-1">
                    Giải pháp tối ưu cho nhu cầu quản lý logistics của bạn
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Sẵn sàng bắt đầu?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Liên hệ với chúng tôi ngay hôm nay để biết thêm về các giải pháp
            của CEH
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://cehsoft.com/lien-he"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-primary hover:bg-gray-100 px-8 py-4 rounded-full font-bold text-lg transition-all hover:shadow-xl"
            >
              Liên hệ ngay
            </a>
            <Link
              to="/employee-stats"
              className="border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-4 rounded-full font-bold text-lg transition-all hover:shadow-xl"
            >
              Xem thống kê
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
