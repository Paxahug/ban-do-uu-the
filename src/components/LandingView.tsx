import { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronRight,
  X,
} from 'lucide-react';
import {
  DIMENSION_ORDER,
  DIMENSIONS,
  FUNNEL_TOPICS,
} from '../data/quizData';
import { FunnelTopicPreview, ScoredDimension } from '../types/quiz';
import { RadarChartCanvas } from './RadarChartCanvas';
import { playSoftClickSound, triggerHaptic } from '../utils/sound';

interface LandingViewProps {
  isDark: boolean;
  soundEnabled: boolean;
  hasSavedProgress: boolean;
  onStartQuiz: () => void;
  onResumeQuiz: () => void;
}

const SAMPLE_PREVIEW_DIMENSIONS: ScoredDimension[] = [
  { key: 'creative', meta: DIMENSIONS.creative, rawScore: 18, percentage: 91 },
  { key: 'logic', meta: DIMENSIONS.logic, rawScore: 12, percentage: 68 },
  { key: 'social', meta: DIMENSIONS.social, rawScore: 14, percentage: 76 },
  { key: 'intrapersonal', meta: DIMENSIONS.intrapersonal, rawScore: 11, percentage: 64 },
  { key: 'execution', meta: DIMENSIONS.execution, rawScore: 10, percentage: 58 },
  { key: 'intuition', meta: DIMENSIONS.intuition, rawScore: 16, percentage: 85 },
];

export function LandingView({
  isDark,
  soundEnabled,
  hasSavedProgress,
  onStartQuiz,
  onResumeQuiz,
}: LandingViewProps) {
  const [selectedTopic, setSelectedTopic] = useState<FunnelTopicPreview | null>(null);

  const handlePrimaryStart = () => {
    playSoftClickSound(soundEnabled);
    triggerHaptic(15);
    onStartQuiz();
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-20 sm:space-y-24">
      {/* 1. Hero Section — Asymmetric 2-Column Editorial Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <span className="font-semibold text-emerald-700 dark:text-emerald-400">
              Khám phá 6 thiên hướng ưu thế (phi chẩn đoán)
            </span>
            <span aria-hidden="true">·</span>
            <span>Dành cho người trẻ tại Việt Nam</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-zinc-800 dark:text-zinc-100 leading-[1.15] max-w-2xl">
            Điều bạn làm tốt nhất lúc rảnh rỗi có thể là mỏ vàng nghề tay trái của bạn.
          </h1>

          <p className="text-[15px] sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-xl">
            Đừng chọn nghề tay trái theo phong trào rồi bỏ dở sau 2 tuần. Dành 60 giây trả lời 5 tình huống đời sống miễn phí để soi chiếu thiên hướng tự nhiên, sau đó mở khóa bản đồ 6 chiều đầy đủ và Top 3 hướng kiếm tiền phù hợp nhất.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3">
            <button
              type="button"
              onClick={handlePrimaryStart}
              className="w-full sm:w-auto min-h-[52px] px-7 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 active:scale-[0.99] text-white text-sm sm:text-[15px] font-semibold transition-all inline-flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0"
            >
              <span>Bắt đầu khám phá (Miễn phí)</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            {hasSavedProgress && (
              <button
                type="button"
                onClick={() => {
                  playSoftClickSound(soundEnabled);
                  onResumeQuiz();
                }}
                className="w-full sm:w-auto min-h-[52px] px-5 py-3.5 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-200 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              >
                Tiếp tục phiên trước
              </button>
            )}
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-zinc-500 dark:text-zinc-400">
            <span>5 câu đầu hoàn toàn miễn phí</span>
            <span aria-hidden="true">·</span>
            <span>Không cần đăng ký tài khoản</span>
            <span aria-hidden="true">·</span>
            <span>Xuất ảnh thẻ 9:16 đăng Story</span>
          </div>
        </div>

        {/* Right Showcase Card: Live Sample Radar + Result Preview */}
        <div className="lg:col-span-5 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200/90 dark:border-zinc-800 p-6 sm:p-7 flex flex-col justify-between space-y-5">
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-zinc-200/70 dark:border-zinc-800">
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Mẫu báo cáo 6 chiều
              </p>
              <h2 className="text-lg font-bold text-zinc-800 dark:text-zinc-100 mt-0.5">
                Kiến Trúc Sư Ý Tưởng
              </h2>
            </div>
            <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums shrink-0">
              Mã CR-01
            </span>
          </div>

          <RadarChartCanvas
            dimensions={SAMPLE_PREVIEW_DIMENSIONS}
            isDark={isDark}
            compact
          />

          <div className="pt-4 border-t border-zinc-200/70 dark:border-zinc-800 space-y-2.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-zinc-500 dark:text-zinc-400">Ưu thế dẫn đầu</span>
              <span className="font-semibold text-zinc-800 dark:text-zinc-100 tabular-nums">
                Sáng tạo 91% · Trực giác 85%
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-zinc-500 dark:text-zinc-400">Nghề tay trái gợi ý</span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400 text-right">
                KOC Ngách & Sản phẩm số
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Mechanism: 6 Dimensions Editorial Grid */}
      <section id="co-che" className="space-y-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
            Cơ sở đánh giá phi chẩn đoán
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100 mt-1.5">
            24 tình huống đời sống bóc tách 6 chiều năng lực kiếm tiền
          </h2>
          <p className="text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400 mt-2 leading-relaxed">
            Thay vì hỏi lý thuyết khô khan, mỗi câu hỏi đặt bạn vào bối cảnh thật của người trẻ Việt Nam: xử lý deadline cuối tuần, quan sát quán cà phê, phản ứng khi khách chê giá hay quyết định đầu tư bản thân.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-7 pt-2 border-t border-zinc-200 dark:border-zinc-800">
          {DIMENSION_ORDER.map((key) => {
            const dim = DIMENSIONS[key];
            return (
              <div key={key} className="pt-5 space-y-2">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    {dim.indexLabel}
                  </span>
                  <h3 className="text-base font-bold text-zinc-800 dark:text-zinc-100">
                    {dim.name}
                  </h3>
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {dim.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Transparent 2-Stage Funnel Pricing */}
      <section id="lo-trinh" className="space-y-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
            Trải nghiệm trước, mở khóa sau
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100 mt-1.5">
            Hai chặng rõ ràng — chi phí chỉ bằng một ly cà phê sữa
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Free Stage */}
          <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200/90 dark:border-zinc-800 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-100">
                  Chặng 1 · Trải nghiệm nhanh
                </h3>
                <span className="font-mono text-lg font-bold text-zinc-800 dark:text-zinc-100 tabular-nums">
                  0đ
                </span>
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Phù hợp để kiểm chứng độ "chạm" của bộ đề chỉ trong 1 phút mà không cần thanh toán hay để lại số điện thoại.
              </p>
              <ul className="space-y-2.5 text-sm text-zinc-700 dark:text-zinc-300 pt-2">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>5 tình huống thực tế đầu tiên chọn lọc</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>Nhận ngay thẻ tóm tắt thiên hướng nổi trội sớm</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>Xem trước cấu trúc bản đồ năng lực 6 chiều</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={handlePrimaryStart}
              className="w-full min-h-[46px] px-5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-100 text-sm font-semibold transition-colors whitespace-nowrap"
            >
              Làm thử 5 câu miễn phí
            </button>
          </div>

          {/* Pro Stage */}
          <div className="bg-zinc-900 dark:bg-zinc-900 rounded-2xl border border-zinc-800 dark:border-zinc-700 p-6 sm:p-8 text-zinc-100 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-lg font-bold text-white">
                  Chặng 2 · Bản chuyên sâu Pro
                </h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-xs text-zinc-500 line-through tabular-nums">
                    49.000đ
                  </span>
                  <span className="font-mono text-xl font-extrabold text-emerald-400 tabular-nums">
                    19.000đ
                  </span>
                </div>
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed">
                Mở khóa sau khi bạn đã hài lòng với 5 câu đầu. Quét mã VietQR đối soát nhanh, mở ngay 19 tình huống chuyên sâu và toàn bộ báo cáo.
              </p>
              <ul className="space-y-2.5 text-sm text-zinc-200 pt-2">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Hoàn thiện đủ 24 tình huống loại bỏ sai số cảm tính</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Biểu đồ Radar 6 chiều + 3 ưu thế + 2 điểm mù cần sửa</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Top 3 nghề tay trái thực chiến kèm bước làm tuần 1</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Xuất ảnh PNG Thẻ Căn Cước Năng Lực 9:16 kèm mã QR</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={handlePrimaryStart}
              className="w-full min-h-[46px] px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <span>Bắt đầu từ 5 câu miễn phí trước</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. Replicable Vietnam Funnel Ecosystem (Step 6 from context doc) */}
      <section id="mo-rong" className="space-y-6 pt-4 border-t border-zinc-200 dark:border-zinc-800">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Hệ chủ đề Việt hóa · Tối ưu viral trên TikTok & Threads
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100 mt-1">
              Các bộ trắc nghiệm khác cùng cấu trúc phễu
            </h2>
          </div>
        </div>

        <div className="divide-y divide-zinc-200/80 dark:divide-zinc-800 border-t border-b border-zinc-200/80 dark:border-zinc-800">
          {FUNNEL_TOPICS.map((topic) => {
            const isActive = topic.status === 'active';
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => {
                  playSoftClickSound(soundEnabled);
                  if (isActive) {
                    onStartQuiz();
                  } else {
                    setSelectedTopic(topic);
                  }
                }}
                className="w-full text-left py-4 sm:py-5 flex items-center justify-between gap-4 hover:bg-zinc-100/70 dark:hover:bg-zinc-900/80 px-2 -mx-2 rounded-xl transition-colors group"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                    <span
                      className={
                        isActive
                          ? 'font-semibold text-emerald-700 dark:text-emerald-400'
                          : 'font-medium text-zinc-500 dark:text-zinc-400'
                      }
                    >
                      {isActive ? 'Đang mở làm ngay' : 'Mẫu phễu mở rộng'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{topic.priceLabel}</span>
                  </div>
                  <h3 className="text-base font-bold text-zinc-800 dark:text-zinc-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                    {topic.title}
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-1">
                    “{topic.hookHeadline}”
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 shrink-0 whitespace-nowrap">
                  <span className="hidden sm:inline">
                    {isActive ? 'Làm bài ngay' : 'Xem cấu trúc phễu'}
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Topic Preview Sheet / Modal (Zero Dead Clicks) */}
      {selectedTopic && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-zinc-950/55 backdrop-blur-sm p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="topic-preview-title"
        >
          <div className="w-full sm:max-w-lg bg-white dark:bg-zinc-900 rounded-t-3xl sm:rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 space-y-5 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  Cấu trúc phễu nhân bản · Giá đề xuất {selectedTopic.priceLabel}
                </p>
                <h3
                  id="topic-preview-title"
                  className="text-lg font-bold text-zinc-800 dark:text-zinc-100 mt-1"
                >
                  {selectedTopic.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTopic(null)}
                aria-label="Đóng xem trước"
                className="min-h-[44px] min-w-[44px] -mr-2 -mt-2 flex items-center justify-center rounded-xl text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-sm border-t border-zinc-200/80 dark:border-zinc-800 pt-4">
              <div>
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Tiêu đề kéo traffic (Hook)
                </p>
                <p className="font-semibold text-zinc-800 dark:text-zinc-100 mt-1">
                  “{selectedTopic.hookHeadline}”
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Câu hỏi mở đầu mẫu
                </p>
                <p className="text-zinc-700 dark:text-zinc-300 mt-1 leading-relaxed">
                  {selectedTopic.sampleQuestion}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-zinc-200/70 dark:border-zinc-800 text-xs">
                <div>
                  <p className="text-zinc-500 dark:text-zinc-400">Tệp người dùng mục tiêu</p>
                  <p className="text-zinc-700 dark:text-zinc-200 mt-1 leading-relaxed">
                    {selectedTopic.targetAudience}
                  </p>
                </div>
                <div>
                  <p className="text-zinc-500 dark:text-zinc-400">Kênh viral chính tại VN</p>
                  <p className="text-zinc-700 dark:text-zinc-200 mt-1 leading-relaxed">
                    {selectedTopic.viralChannel}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setSelectedTopic(null);
                  handlePrimaryStart();
                }}
                className="flex-1 min-h-[46px] px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                Trải nghiệm ngay bộ đề Ưu Thế & Nghề Tay Trái
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Disclaimer Footer */}
      <footer className="pt-8 border-t border-zinc-200 dark:border-zinc-800">
        <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed text-center max-w-3xl mx-auto">
          Bài khám phá xu hướng cá nhân dựa trên câu trả lời tự báo, không phải công cụ chẩn đoán hay bài kiểm tra chuẩn hoá, và không dự đoán thu nhập.
        </p>
      </footer>
    </div>
  );
}
