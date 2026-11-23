import { useEffect, useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import QRCode from 'qrcode';
import { Check, Copy, Download, Loader2, User } from 'lucide-react';
import { CardThemeId, QuizReport, ScoredDimension } from '../types/quiz';
import { playSoftClickSound, playSuccessChime, triggerHaptic } from '../utils/sound';

interface ShareableResultCardProps {
  report: QuizReport;
  userName: string;
  onUserNameChange: (name: string) => void;
  soundEnabled: boolean;
}

interface ThemeClasses {
  id: CardThemeId;
  label: string;
  cardBg: string;
  cardBorder: string;
  primaryText: string;
  secondaryText: string;
  mutedText: string;
  accentText: string;
  divider: string;
  surfaceBg: string;
  radarStroke: string;
  radarFill: string;
  radarGrid: string;
  radarLabel: string;
  qrBg: string;
  exportBgHex: string;
}

const CARD_THEMES: Record<CardThemeId, ThemeClasses> = {
  emerald: {
    id: 'emerald',
    label: 'Ngọc Bích',
    cardBg: 'bg-[#f4f9f7]',
    cardBorder: 'border-[#cfe5dc]',
    primaryText: 'text-[#162923]',
    secondaryText: 'text-[#3a544b]',
    mutedText: 'text-[#5b756c]',
    accentText: 'text-[#047857]',
    divider: 'border-[#d3e6de]',
    surfaceBg: 'bg-[#ffffff]',
    radarStroke: '#047857',
    radarFill: 'rgba(4, 120, 87, 0.18)',
    radarGrid: '#cde0d8',
    radarLabel: '#2c443c',
    qrBg: 'bg-[#ffffff]',
    exportBgHex: '#f4f9f7',
  },
  editorial: {
    id: 'editorial',
    label: 'Giấy Kem',
    cardBg: 'bg-[#faf8f5]',
    cardBorder: 'border-[#e7e2d9]',
    primaryText: 'text-[#26231f]',
    secondaryText: 'text-[#524c44]',
    mutedText: 'text-[#787168]',
    accentText: 'text-[#b45309]',
    divider: 'border-[#e5dfd4]',
    surfaceBg: 'bg-[#ffffff]',
    radarStroke: '#b45309',
    radarFill: 'rgba(180, 83, 9, 0.16)',
    radarGrid: '#dfd8cc',
    radarLabel: '#443e37',
    qrBg: 'bg-[#ffffff]',
    exportBgHex: '#faf8f5',
  },
  midnight: {
    id: 'midnight',
    label: 'Đêm Đô Thị',
    cardBg: 'bg-[#121518]',
    cardBorder: 'border-[#272d34]',
    primaryText: 'text-[#f4f6f8]',
    secondaryText: 'text-[#c2cbd4]',
    mutedText: 'text-[#8995a1]',
    accentText: 'text-[#34d399]',
    divider: 'border-[#262c33]',
    surfaceBg: 'bg-[#1a1f24]',
    radarStroke: '#34d399',
    radarFill: 'rgba(52, 211, 153, 0.22)',
    radarGrid: '#2d353e',
    radarLabel: '#d6dee6',
    qrBg: 'bg-[#ffffff]',
    exportBgHex: '#121518',
  },
};

function MiniSvgRadar({
  dimensions,
  stroke,
  fill,
  grid,
  labelColor,
}: {
  dimensions: ScoredDimension[];
  stroke: string;
  fill: string;
  grid: string;
  labelColor: string;
}) {
  const cx = 130;
  const cy = 104;
  const maxR = 66;
  const levels = [0.33, 0.66, 1];

  const getPoint = (index: number, ratio: number) => {
    const angle = (Math.PI * 2 * index) / dimensions.length - Math.PI / 2;
    return {
      x: cx + Math.cos(angle) * maxR * ratio,
      y: cy + Math.sin(angle) * maxR * ratio,
    };
  };

  const dataPolygon = dimensions
    .map((d, i) => {
      const p = getPoint(i, d.percentage / 100);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg
      viewBox="0 0 260 208"
      className="w-full max-w-[244px] h-auto mx-auto block"
      role="img"
      aria-label="Biểu đồ 6 chiều năng lực"
    >
      {levels.map((lvl) => {
        const pts = dimensions
          .map((_, i) => {
            const p = getPoint(i, lvl);
            return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
          })
          .join(' ');
        return (
          <polygon
            key={lvl}
            points={pts}
            fill="none"
            stroke={grid}
            strokeWidth="1"
          />
        );
      })}

      {dimensions.map((_, i) => {
        const outer = getPoint(i, 1);
        return (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={outer.x}
            y2={outer.y}
            stroke={grid}
            strokeWidth="1"
          />
        );
      })}

      <polygon
        points={dataPolygon}
        fill={fill}
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {dimensions.map((d, i) => {
        const pt = getPoint(i, d.percentage / 100);
        const labelPt = getPoint(i, 1.24);
        const anchor =
          Math.abs(labelPt.x - cx) < 10
            ? 'middle'
            : labelPt.x > cx
            ? 'start'
            : 'end';
        const dy = labelPt.y < cy - 25 ? -2 : labelPt.y > cy + 25 ? 8 : 3;

        return (
          <g key={d.key}>
            <circle cx={pt.x} cy={pt.y} r="3.4" fill={stroke} />
            <text
              x={labelPt.x}
              y={labelPt.y + dy}
              textAnchor={anchor}
              fill={labelColor}
              fontSize="10"
              fontWeight="600"
              fontFamily="Be Vietnam Pro, system-ui, sans-serif"
            >
              {d.meta.shortName}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function ShareableResultCard({
  report,
  userName,
  onUserNameChange,
  soundEnabled,
}: ShareableResultCardProps) {
  const [themeId, setThemeId] = useState<CardThemeId>('emerald');
  const [qrUrl, setQrUrl] = useState<string>('');
  const [exporting, setExporting] = useState<boolean>(false);
  const [exportSuccess, setExportSuccess] = useState<boolean>(false);
  const [exportError, setExportError] = useState<string | null>(null);
  const [copiedCaption, setCopiedCaption] = useState<boolean>(false);
  const cardRef = useRef<HTMLDivElement | null>(null);

  const theme = CARD_THEMES[themeId];
  const displayName = userName.trim() || 'Bạn';
  const topHustle = report.topSideHustles[0];

  useEffect(() => {
    const shareUrl =
      typeof window !== 'undefined' ? window.location.href : 'https://bandouuthe.vn';
    QRCode.toDataURL(shareUrl, {
      width: 144,
      margin: 1,
      color: {
        dark: '#18181b',
        light: '#ffffff',
      },
      errorCorrectionLevel: 'M',
    })
      .then((url) => setQrUrl(url))
      .catch(() => setQrUrl(''));
  }, []);

  const handleDownloadCard = async () => {
    if (!cardRef.current || exporting) return;
    playSoftClickSound(soundEnabled);
    triggerHaptic(15);
    setExporting(true);
    setExportError(null);

    try {
      const canvas = await html2canvas(cardRef.current, {
        scale: 2.5,
        useCORS: true,
        backgroundColor: theme.exportBgHex,
        logging: false,
      });

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      const safeName = displayName
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-zA-Z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
        .toLowerCase();
      link.download = `the-nang-luc-${safeName || 'ban-do-uu-the'}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      playSuccessChime(soundEnabled);
      setExportSuccess(true);
      window.setTimeout(() => setExportSuccess(false), 2600);
    } catch {
      setExportError('Không thể xuất ảnh tự động trên trình duyệt này. Bạn có thể chụp màn hình trực tiếp thẻ phía trên.');
    } finally {
      setExporting(false);
    }
  };

  const handleCopyShareCaption = async () => {
    playSoftClickSound(soundEnabled);
    triggerHaptic(10);
    const caption = `Vừa đo xong Bản Đồ Ưu Thế 6 chiều của mình:\n- Nhóm năng lực: ${report.archetype.title} (${report.archetype.code})\n- 2 thế mạnh dẫn đầu: ${report.primary.meta.shortName} (${report.primary.percentage}%) & ${report.secondary.meta.shortName} (${report.secondary.percentage}%)\n- Nghề tay trái hợp nhất: ${topHustle.title} (${topHustle.matchPercent}% phù hợp)\nAi tò mò điểm mạnh kiếm tiền của mình thì làm thử 5 câu miễn phí nhé!`;

    try {
      await navigator.clipboard.writeText(caption);
    } catch {
      // Clipboard fallback ignored silently
    }
    setCopiedCaption(true);
    window.setTimeout(() => setCopiedCaption(false), 2200);
  };

  return (
    <section
      id="share-card"
      className="pt-10 border-t border-zinc-200 dark:border-zinc-800"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              Thẻ căn cước năng lực · Tỷ lệ 9:16 Story
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100 mt-1.5">
              Lưu ảnh kết quả để khoe lên Story & Threads
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2 leading-relaxed">
              Cá nhân hóa tên hiển thị và chọn tông màu bạn thích. Ảnh tải về đạt độ nét cao chuẩn 9:16, tích hợp sẵn mã QR để bạn bè cùng đo thử.
            </p>
          </div>

          {/* Display Name Input */}
          <div className="space-y-2">
            <label
              htmlFor="card-display-name"
              className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Tên hoặc biệt danh in trên thẻ
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="card-display-name"
                type="text"
                maxLength={28}
                value={userName}
                onChange={(e) => onUserNameChange(e.target.value)}
                placeholder="Ví dụ: Minh Anh hoặc @minhanh"
                className="w-full min-h-[44px] pl-10 pr-4 py-2.5 text-sm rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/30 focus:border-emerald-600 transition-colors"
              />
            </div>
          </div>

          {/* Theme Switcher */}
          <div className="space-y-2">
            <span className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Tông màu thẻ
            </span>
            <div className="grid grid-cols-3 gap-2 p-1 bg-zinc-100 dark:bg-zinc-900 rounded-xl border border-zinc-200/70 dark:border-zinc-800">
              {(['emerald', 'editorial', 'midnight'] as CardThemeId[]).map((id) => {
                const isActive = themeId === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      playSoftClickSound(soundEnabled);
                      setThemeId(id);
                    }}
                    className={`min-h-[40px] px-3 py-2 text-xs font-medium rounded-lg transition-all whitespace-nowrap ${
                      isActive
                        ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-sm'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                    }`}
                  >
                    {CARD_THEMES[id].label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Export & Share Actions */}
          <div className="space-y-3 pt-2">
            <button
              type="button"
              onClick={handleDownloadCard}
              disabled={exporting}
              className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 active:scale-[0.99] text-white text-sm font-semibold transition-all flex items-center justify-center gap-2 disabled:opacity-75 whitespace-nowrap"
            >
              {exporting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Đang xuất ảnh PNG độ nét cao...</span>
                </>
              ) : exportSuccess ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Đã tải ảnh thẻ kết quả về máy</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Lưu ảnh kết quả (PNG 9:16)</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleCopyShareCaption}
              className="w-full min-h-[44px] px-5 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-200 text-sm font-medium transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
            >
              {copiedCaption ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Đã sao chép mẫu caption đăng Threads / FB</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Sao chép tóm tắt đăng Threads / Story</span>
                </>
              )}
            </button>

            {exportError && (
              <p className="text-xs text-rose-600 dark:text-rose-400 leading-relaxed">
                {exportError}
              </p>
            )}
          </div>
        </div>

        {/* Live 9:16 Export Card Preview Column */}
        <div className="lg:col-span-7 flex justify-center">
          <div className="w-full max-w-[360px] rounded-[24px] shadow-sm">
            {/* Captured Node: strictly uses arbitrary #hex utilities so html2canvas never encounters oklch() */}
            <div
              ref={cardRef}
              className={`export-card-root w-full rounded-[24px] border p-6 flex flex-col justify-between ${theme.cardBg} ${theme.cardBorder}`}
            >
              {/* Card Header */}
              <div className={`flex items-center justify-between gap-3 pb-4 border-b border-dashed ${theme.divider}`}>
                <span className={`export-card-display text-xs font-bold tracking-tight ${theme.primaryText}`}>
                  Bản Đồ Ưu Thế
                </span>
                <span className={`export-card-mono text-[11px] font-medium ${theme.mutedText}`}>
                  Mã {report.archetype.code} · 6 Chiều
                </span>
              </div>

              {/* Archetype Identity */}
              <div className="pt-5 pb-2">
                <p className={`text-xs font-medium ${theme.mutedText}`}>
                  Thẻ năng lực cá nhân của {displayName}
                </p>
                <h3
                  className={`export-card-display text-[22px] leading-snug font-extrabold mt-1 ${theme.primaryText}`}
                >
                  {report.archetype.title}
                </h3>
                <p className={`text-xs mt-1.5 leading-relaxed ${theme.secondaryText}`}>
                  “{report.archetype.signatureQuote}”
                </p>
              </div>

              {/* Embedded SVG 6-Axis Radar */}
              <div className="py-2">
                <MiniSvgRadar
                  dimensions={report.dimensions}
                  stroke={theme.radarStroke}
                  fill={theme.radarFill}
                  grid={theme.radarGrid}
                  labelColor={theme.radarLabel}
                />
              </div>

              {/* Strengths & Side Hustle Summary */}
              <div className={`rounded-[16px] p-4 space-y-3 border ${theme.surfaceBg} ${theme.cardBorder}`}>
                <div className={`pb-3 border-b ${theme.divider}`}>
                  <p className={`text-[11px] font-medium ${theme.mutedText}`}>
                    Hai ưu thế dẫn đầu
                  </p>
                  <div className="mt-1.5 flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className={theme.primaryText}>
                      01. {report.primary.meta.shortName}
                    </span>
                    <span className={`export-card-mono ${theme.accentText}`}>
                      {report.primary.percentage}/100
                    </span>
                  </div>
                  <div className="mt-1 flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className={theme.primaryText}>
                      02. {report.secondary.meta.shortName}
                    </span>
                    <span className={`export-card-mono ${theme.accentText}`}>
                      {report.secondary.percentage}/100
                    </span>
                  </div>
                </div>

                <div>
                  <p className={`text-[11px] font-medium ${theme.mutedText}`}>
                    Nghề tay trái hợp nhất · {topHustle.matchPercent}% phù hợp
                  </p>
                  <p className={`text-xs font-bold mt-1 leading-snug ${theme.primaryText}`}>
                    {topHustle.title}
                  </p>
                  <p className={`export-card-mono text-[11px] mt-1 ${theme.accentText}`}>
                    Tiềm năng: {topHustle.incomeRange}
                  </p>
                </div>
              </div>

              {/* QR Footer */}
              <div className="pt-5 mt-4 flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className={`text-xs font-bold ${theme.primaryText}`}>
                    Đo thử bản đồ của bạn
                  </p>
                  <p className={`text-[11px] leading-snug ${theme.mutedText}`}>
                    Quét mã QR làm 5 câu miễn phí trong 60 giây
                  </p>
                </div>
                {qrUrl && (
                  <div className={`p-1.5 rounded-[10px] shrink-0 border ${theme.qrBg} ${theme.cardBorder}`}>
                    <img
                      src={qrUrl}
                      alt="Mã QR liên kết bài trắc nghiệm"
                      className="w-14 h-14 block"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
