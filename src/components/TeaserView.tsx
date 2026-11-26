import { ArrowRight, Check, Lock, RotateCcw } from 'lucide-react';
import { QuizReport } from '../types/quiz';
import { RadarChartCanvas } from './RadarChartCanvas';
import { playSoftClickSound, triggerHaptic } from '../utils/sound';

interface TeaserViewProps {
  report: QuizReport;
  isDark: boolean;
  soundEnabled: boolean;
  onOpenPayment: () => void;
  onRestart: () => void;
}

export function TeaserView({
  report,
  isDark,
  soundEnabled,
  onOpenPayment,
  onRestart,
}: TeaserViewProps) {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      {/* Top Teaser Summary Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Unlocked Preliminary Result (Left 7 cols) */}
        <div className="lg:col-span-7 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200/90 dark:border-zinc-800 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="font-medium text-emerald-700 dark:text-emerald-400">
                Kết quả sơ bộ (5/24 câu)
              </span>
              <span aria-hidden="true">·</span>
              <span>Tín hiệu sớm</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-800 dark:text-zinc-100 leading-tight">
              Trục đang dẫn đầu:{' '}
              <span className="text-emerald-700 dark:text-emerald-400">
                {report.primary.meta.name}
              </span>{' '}
              — kết quả sơ bộ sau 5/24 câu
            </h1>

            <p className="text-[15px] sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
              Đây mới là tín hiệu ban đầu dựa trên 5 tình huống đầu tiên. Hoàn thiện thêm 19 tình huống còn lại sẽ giúp cân đối đủ 6 thiên hướng ưu thế và xác định nhóm nổi trội chính xác hơn.
            </p>
          </div>

          <div className="pt-6 border-t border-zinc-200/80 dark:border-zinc-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Trục đang dẫn đầu (sơ bộ)
              </p>
              <p className="text-base font-bold text-zinc-800 dark:text-zinc-100 mt-1">
                {report.primary.meta.name}
              </p>
              <p className="text-xs font-mono text-emerald-700 dark:text-emerald-400 mt-0.5 tabular-nums">
                Tín hiệu sớm: {report.primary.percentage}/100
              </p>
            </div>

            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Trục bổ trợ tiềm năng
              </p>
              <p className="text-base font-bold text-zinc-800 dark:text-zinc-100 mt-1">
                {report.secondary.meta.name}
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Cần thêm 19 tình huống để xác định tỷ lệ chính xác
              </p>
            </div>
          </div>
        </div>

        {/* Paywall Value Anchor Card (Right 5 cols) */}
        <div className="lg:col-span-5 bg-zinc-900 dark:bg-zinc-900 rounded-2xl border border-zinc-800 dark:border-zinc-700 p-6 sm:p-8 text-zinc-100 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <p className="text-xs font-medium text-emerald-400">
              Mở khóa trọn bộ phân tích chuyên sâu
            </p>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white leading-snug">
              Xem chính xác nghề tay trái nào giúp bạn kiếm tiền nhanh nhất
            </h2>

            <ul className="space-y-2.5 text-sm text-zinc-300 pt-1">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Trọn bộ 24 tình huống đời sống khám phá 6 thiên hướng ưu thế</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Biểu đồ Radar 6 chiều & phân tích 3 ưu thế + 2 điểm mù</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Top 3 nghề tay trái thực chiến tại Việt Nam kèm lộ trình tuần 1</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Xuất ảnh Thẻ Căn Cước Năng Lực 9:16 đăng Story & Threads</span>
              </li>
            </ul>
          </div>

          <div className="space-y-3 pt-4 border-t border-zinc-800">
            <div className="flex items-baseline justify-between">
              <span className="text-xs text-zinc-400">Phí mở khóa 1 lần</span>
              <div className="flex items-baseline gap-2">
                <span className="text-xs text-zinc-500 line-through tabular-nums">
                  49.000đ
                </span>
                <span className="text-2xl font-extrabold text-white tabular-nums">
                  19.000đ
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                playSoftClickSound(soundEnabled);
                triggerHaptic(15);
                onOpenPayment();
              }}
              className="w-full min-h-[50px] px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-[0.99] text-white font-semibold text-sm transition-all flex items-center justify-center gap-2"
            >
              <span>Mở khóa toàn bộ 24 câu hỏi & Báo cáo 6 chiều — 19.000đ</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            <p className="text-[11px] text-zinc-400 text-center">
              Thanh toán quét mã VietQR trong 5 giây · Mở khóa tức thì
            </p>
          </div>
        </div>
      </div>

      {/* Blurred Locked Preview Section */}
      <div className="relative rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Blurred Radar */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-zinc-400 mb-3 text-center">
              Biểu đồ Radar 6 chiều (Đang khóa)
            </p>
            <RadarChartCanvas
              dimensions={report.dimensions}
              isDark={isDark}
              blurred
              compact
            />
          </div>

          {/* Blurred Report Preview Content */}
          <div className="lg:col-span-7 space-y-6 select-none pointer-events-none blur-[6px] opacity-60">
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-100">
                Top 3 Nghề Tay Trái Phù Hợp Nhất Với Bạn
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                01. {report.topSideHustles[0].title} — Mức thu nhập tham khảo{' '}
                {report.topSideHustles[0].incomeRange}
              </p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                02. {report.topSideHustles[1].title} — Mức thu nhập tham khảo{' '}
                {report.topSideHustles[1].incomeRange}
              </p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                03. {report.topSideHustles[2].title} — Mức thu nhập tham khảo{' '}
                {report.topSideHustles[2].incomeRange}
              </p>
            </div>

            <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-2">
              <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-100">
                Điểm mù đang kìm hãm thu nhập của bạn
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                {report.blindSpot.meta.blindSpotTitle}: {report.blindSpot.meta.blindSpotDetail}
              </p>
            </div>
          </div>
        </div>

        {/* Crisp Lock Scrim Overlay */}
        <div className="absolute inset-0 bg-white/55 dark:bg-zinc-950/60 backdrop-blur-[2px] flex flex-col items-center justify-center p-6 text-center">
          <div className="max-w-md space-y-4">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 flex items-center justify-center shadow-sm">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-zinc-800 dark:text-zinc-100">
              Báo cáo chuyên sâu 6 chiều & Top 3 nghề tay trái đang được khóa
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              Hoàn thiện thêm 19 tình huống thực tế để loại bỏ sai số và nhận bản đồ năng lực đầy đủ kèm thẻ xuất ảnh 9:16.
            </p>
            <div className="pt-1 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  playSoftClickSound(soundEnabled);
                  triggerHaptic(15);
                  onOpenPayment();
                }}
                className="w-full sm:w-auto min-h-[46px] px-6 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                Mở khóa ngay · 19.000đ
              </button>
              <button
                type="button"
                onClick={onRestart}
                className="w-full sm:w-auto min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Làm lại 5 câu đầu</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <footer className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
        <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed text-center max-w-3xl mx-auto">
          Bài khám phá xu hướng cá nhân dựa trên câu trả lời tự báo, không phải công cụ chẩn đoán hay bài kiểm tra chuẩn hoá, và không dự đoán thu nhập.
        </p>
      </footer>
    </div>
  );
}
