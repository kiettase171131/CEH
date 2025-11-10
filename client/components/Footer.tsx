export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Column 1: Logo and Description */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <span className="text-primary font-bold text-xl">C</span>
              </div>
              <span className="font-bold text-xl">CEH Software</span>
            </div>
            <p className="text-white text-sm leading-relaxed">
              <strong>Công Ty TNHH Dịch Vụ Tin Học CEH</strong> là đối tác chiến lược của nhiều đơn vị Logistics và Hãng Tàu: Tập Đoàn Gemadept, Tổng Công ty Tân Cảng Sài Gòn, Công ty Cổ Phần Cảng Sài Gòn, Cảng Quốc Tế SP-ITC. Với các giải pháp chuyên biệt về khai thác Cảng (VTOS), Cảng Điện Tử (Eport), Quản lý Vật Tư Cảng Biển (EMMS), Cổng Thông Minh Cảng Biển (Smartgate), Quản lý sửa chữa container (M&R), Quản lý Tàu Lai Dắt, Quản lý & Điều hành ICD/Depot, Hải Quan Tự Động (CAS).
            </p>
          </div>

          {/* Column 2: Contact Information */}
          <div className="flex flex-col gap-4">
            <h3 className="font-bold text-lg">Thông tin liên hệ</h3>
            <div className="space-y-3 text-sm">
              <div>
                <strong>Email:</strong>
                <a href="mailto:ceh@cehsoft.com" className="block hover:underline">
                  ceh@cehsoft.com
                </a>
              </div>
              <div>
                <strong>Điện thoại:</strong>
                <a href="tel:02862704523" className="block hover:underline">
                  028 6270 4523
                </a>
              </div>
              <div>
                <strong>Địa chỉ:</strong>
                <p>Số 64/1K, Đường Võ Oanh, Phường Thạnh Mỹ Tây, TP.Hồ Chí Minh, Việt Nam</p>
              </div>
              <div>
                <strong>Văn phòng đại diện:</strong>
                <p>CEH Building, 107 Bến Vân Đồn, Phường Khánh Hội, TP Hồ Chí Minh</p>
              </div>
            </div>
          </div>

          {/* Column 3: Hours */}
          <div className="flex flex-col gap-4">
            <h3 className="font-bold text-lg">Giờ làm việc</h3>
            <div className="space-y-2 text-sm">
              <p>
                <strong>Thứ 2 - Thứ 6:</strong>
                <span className="block">8:00 - 17:00</span>
              </p>
              <p>
                <strong>Thứ 7:</strong>
                <span className="block">8:00 - 12:00</span>
              </p>
              <p className="pt-4 text-blue-100">
                © 2024 CEH Software Solutions. All rights reserved.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom border */}
        <div className="border-t border-blue-400 mt-8 pt-8 text-center text-sm text-blue-100">
          <p>Nền tảng công nghệ hiện đại cho các giải pháp Logistics và Cảng Biển</p>
        </div>
      </div>
    </footer>
  );
}
