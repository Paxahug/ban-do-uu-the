import { ArrowDown, Briefcase, CheckCircle2, RotateCcw, AlertCircle } from 'lucide-react';
import { QuizReport } from '../types/quiz';
import { RadarChartCanvas } from './RadarChartCanvas';
import { ShareableResultCard } from './ShareableResultCard';
import { playSoftClickSound } from '../utils/sound';

interface ReportViewProps {
  report: QuizReport;
  userName: string;
  onUserNameChange: (name: string) => void;
  isDark: boolean;
  soundEnabled: boolean;
  onRestart: () => void;
}

export function ReportView({
  report,
  userName,
  onUserNameChange,
  isDark,
  soundEnabled,
  onRestart,
}: ReportViewProps) {
  const topThreeStrengths = [report.primary, report.secondary, report.tertiary];
  const twoBlindSpots = [report.blindSpot, report.secondBlindSpot];

  const scrollToCard = () => {
    playSoftClickSound(soundEnabled);
    document.getElementById('share-card')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-14">
      {/* 1. Archetype Hero Summary */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <span className="font-semibold text-emerald-700 dark:text-emerald-400">
              Báo cáo chuyên sâu 24/24 câu
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">Mã {report.archetype.code}</span>
            <span aria-hidden="true">·</span>
            <span>{report.archetype.rarityText}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={scrollToCard}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <span>Tạo thẻ ảnh 9:16</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                playSoftClickSound(soundEnabled);
                onRestart();
              }}
              className="min-h-[40px] px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-medium transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Làm lại</span>
            </button>
          </div>
        </div>

        <div className="max-w-3xl space-y-3">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-800 dark:text-zinc-100 leading-tight">
            {report.archetype.title}
          </h1>
          <p className="text-base sm:text-lg font-medium text-emerald-700 dark:text-emerald-400">
            {report.hybridTitle}
          </p>
          <p className="text-[15px] sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed pt-1">
            {report.archetype.deepSummary}
          </p>
        </div>
      </section>

      {/* 2. Radar Chart + 6-Dimension Breakdown */}
      <section className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200/90 dark:border-zinc-800 p-6 sm:p-8">
        <div className="mb-6 pb-5 border-b border-zinc-200/80 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              01. Bản đồ đa trí thông minh ứng dụng
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-800 dark:text-zinc-100 mt-1">
              Biểu đồ năng lực 6 chiều của bạn
            </h2>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
            Thang điểm chuẩn hóa 0 – 100
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <RadarChartCanvas dimensions={report.dimensions} isDark={isDark} />
          </div>

          <div className="lg:col-span-6 space-y-4">
            {report.sortedDimensions.map((dim, idx) => {
              const isTop = idx < 2;
              return (
                <div key={dim.key} className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="min-w-0">
                      <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">
                        {dim.meta.name}
                      </span>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                        {dim.meta.tagline}
                      </p>
                    </div>
                    <span
                      className={`font-mono text-sm font-bold tabular-nums shrink-0 ${
                        isTop
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-zinc-600 dark:text-zinc-300'
                      }`}
                    >
                      {dim.percentage}%
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isTop
                          ? 'bg-emerald-600 dark:bg-emerald-500'
                          : 'bg-zinc-400 dark:bg-zinc-600'
                      }`}
                      style={{ width: `${dim.percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Three Core Strengths & Two Blind Spots */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* 3 Core Strengths */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              02. Lợi thế cạnh tranh tự nhiên
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-800 dark:text-zinc-100 mt-1">
              3 Ưu thế vượt trội cần khai thác mạnh
            </h2>
          </div>

          <div className="divide-y divide-zinc-200/80 dark:divide-zinc-800 border-t border-zinc-200/80 dark:border-zinc-800">
            {topThreeStrengths.map((dim, idx) => (
              <div key={dim.key} className="py-5 space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <h3 className="text-base font-bold text-zinc-800 dark:text-zinc-100">
                      0{idx + 1}. {dim.meta.strengthTitle}
                    </h3>
                  </div>
                  <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums shrink-0">
                    {dim.meta.shortName} · {dim.percentage}%
                  </span>
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed pl-6">
                  {dim.meta.strengthDetail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 2 Blind Spots */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
              03. Góc khuất cần điều chỉnh
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-800 dark:text-zinc-100 mt-1">
              Điểm mù dễ làm chậm thu nhập
            </h2>
          </div>

          <div className="space-y-5">
            {twoBlindSpots.map((dim) => (
              <div
                key={dim.key}
                className="p-5 sm:p-6 rounded-2xl bg-zinc-100/80 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 space-y-3"
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      Trục cần bồi đắp · {dim.meta.name} ({dim.percentage}%)
                    </p>
                    <h3 className="text-base font-bold text-zinc-800 dark:text-zinc-100 mt-0.5">
                      {dim.meta.blindSpotTitle}
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {dim.meta.blindSpotDetail}
                </p>
                <div className="pt-3 border-t border-zinc-200/80 dark:border-zinc-800">
                  <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    Cách khắc phục thực tế
                  </p>
                  <p className="text-sm text-zinc-700 dark:text-zinc-200 mt-1 leading-relaxed">
                    {dim.meta.blindSpotFix}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Top 3 Matched Vietnam Side Hustles */}
      <section className="space-y-6 pt-4 border-t border-zinc-200 dark:border-zinc-800">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
            04. Gợi ý thực chiến tại thị trường Việt Nam
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100 mt-1">
            Top 3 nghề tay trái kiếm ra tiền phù hợp nhất với bạn
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2 leading-relaxed">
            Được xếp hạng dựa trên tổ hợp 2 trục năng lực cao nhất của bạn, ưu tiên các mô hình vốn thấp có thể làm ngoài giờ hành chính.
          </p>
        </div>

        <div className="space-y-5">
          {report.topSideHustles.map((hustle, index) => (
            <article
              key={hustle.id}
              className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200/90 dark:border-zinc-800 p-6 sm:p-7 space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-zinc-200/70 dark:border-zinc-800">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                      Đề xuất 0{index + 1}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{hustle.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>Vốn khởi điểm: {hustle.startupCost}</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-zinc-800 dark:text-zinc-100">
                    {hustle.title}
                  </h3>
                </div>

                <div className="sm:text-right shrink-0">
                  <p className="font-mono text-lg font-extrabold text-emerald-700 dark:text-emerald-400 tabular-nums">
                    {hustle.matchPercent}% phù hợp
                  </p>
                  <p className="font-mono text-xs font-medium text-zinc-600 dark:text-zinc-300 tabular-nums mt-0.5">
                    {hustle.incomeRange}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-7 space-y-2">
                  <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                    Vì sao nghề này khớp với cấu trúc năng lực của bạn
                  </p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    {hustle.whyItFits}
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 pt-1 inline-flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 shrink-0" />
                    <span>Kênh triển khai hiệu quả: {hustle.channels}</span>
                  </p>
                </div>

                <div className="md:col-span-5 pt-4 md:pt-0 md:pl-6 border-t md:border-t-0 md:border-l border-zinc-200/80 dark:border-zinc-800 space-y-1.5">
                  <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    Bước khởi đầu ngay trong tuần 1
                  </p>
                  <p className="text-sm text-zinc-700 dark:text-zinc-200 leading-relaxed">
                    {hustle.weekOneAction}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Shareable Result Card Export */}
      <ShareableResultCard
        report={report}
        userName={userName}
        onUserNameChange={onUserNameChange}
        soundEnabled={soundEnabled}
      />
    </div>
  );
}
