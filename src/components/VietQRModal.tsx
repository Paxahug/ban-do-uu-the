import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  ShieldCheck,
  X,
} from 'lucide-react';
import { buildVietQRDemoPayload, generateOrderCode } from '../utils/scoring';
import { playSoftClickSound, playSuccessChime, triggerHaptic } from '../utils/sound';

interface VietQRModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessUnlock: () => void;
  soundEnabled: boolean;
}

const BANK_NAME = 'MB Bank (Ngân hàng Quân Đội)';
const ACCOUNT_NUMBER = '0388 9919 0000';
const ACCOUNT_NUMBER_RAW = '038899190000';
const ACCOUNT_HOLDER = 'BAN DO UU THE DIGITAL';
const AMOUNT_DISPLAY = '19.000đ';
const AMOUNT_RAW = '19000';

export function VietQRModal({
  isOpen,
  onClose,
  onSuccessUnlock,
  soundEnabled,
}: VietQRModalProps) {
  const [orderCode] = useState<string>(() => generateOrderCode());
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState<number>(15 * 60);
  const [verifyState, setVerifyState] = useState<'idle' | 'verifying' | 'verified'>('idle');

  // Register order on mount
  useEffect(() => {
    if (!isOpen) return;
    void fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderCode, amount: 19000 }),
    }).catch(() => {});
  }, [isOpen, orderCode]);

  // Background auto-polling for payment confirmation (e.g. payOS webhook arrival)
  useEffect(() => {
    if (!isOpen || verifyState === 'verified') return;
    const interval = window.setInterval(async () => {
      try {
        const res = await fetch(`/api/orders/${orderCode}`);
        if (res.ok) {
          const data = await res.json() as { isPaid?: boolean };
          if (data.isPaid) {
            setVerifyState('verified');
            playSuccessChime(soundEnabled);
            triggerHaptic([20, 40, 30]);
            window.setTimeout(() => {
              onSuccessUnlock();
            }, 950);
          }
        }
      } catch {
        // Continue polling silently
      }
    }, 2500);

    return () => window.clearInterval(interval);
  }, [isOpen, orderCode, verifyState, soundEnabled, onSuccessUnlock]);

  useEffect(() => {
    if (!isOpen) return;
    const payload = buildVietQRDemoPayload(orderCode);
    QRCode.toDataURL(payload, {
      width: 240,
      margin: 2,
      color: {
        dark: '#18181b',
        light: '#ffffff',
      },
      errorCorrectionLevel: 'M',
    })
      .then((url) => setQrDataUrl(url))
      .catch(() => setQrDataUrl(''));
  }, [isOpen, orderCode]);

  useEffect(() => {
    if (!isOpen || verifyState !== 'idle') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isOpen, verifyState]);

  useEffect(() => {
    if (!isOpen) {
      setVerifyState('idle');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');

  const handleCopy = async (field: string, value: string) => {
    playSoftClickSound(soundEnabled);
    triggerHaptic(10);
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    }
  };

  const handleConfirmPaid = async () => {
    if (verifyState !== 'idle') return;
    playSoftClickSound(soundEnabled);
    triggerHaptic(18);
    setVerifyState('verifying');

    try {
      // Notify backend of mock-confirm if in preview / testing
      await fetch('/api/orders/mock-confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderCode }),
      }).catch(() => {});
    } catch {
      // Continue
    }

    window.setTimeout(() => {
      setVerifyState('verified');
      playSuccessChime(soundEnabled);
      triggerHaptic([20, 40, 30]);

      window.setTimeout(() => {
        onSuccessUnlock();
      }, 950);
    }, 1250);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-zinc-950/60 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vietqr-modal-title"
    >
      <div className="w-full sm:max-w-md bg-white dark:bg-zinc-900 rounded-t-3xl sm:rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Mobile grab handle */}
        <div className="sm:hidden pt-3 pb-1 flex justify-center">
          <div className="w-10 h-1.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
        </div>

        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200/80 dark:border-zinc-800">
          <div>
            <h2
              id="vietqr-modal-title"
              className="text-base font-bold text-zinc-800 dark:text-zinc-100"
            >
              Thanh toán nhanh qua VietQR
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 tabular-nums">
              Mã đơn {orderCode} · Hết hạn sau {minutes}:{seconds}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={verifyState === 'verifying'}
            aria-label="Đóng cửa sổ thanh toán"
            className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center rounded-xl text-zinc-500 hover:text-zinc-800 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {verifyState === 'verified' ? (
            <div className="py-10 text-center space-y-3">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-100">
                Đã xác nhận thanh toán thành công
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Đang mở khóa 19 câu hỏi chuyên sâu và Báo cáo 6 chiều dành riêng cho bạn...
              </p>
            </div>
          ) : (
            <>
              {/* QR Display Block */}
              <div className="flex flex-col items-center">
                <div className="p-4 bg-white rounded-2xl border border-zinc-200 shadow-sm">
                  <div className="flex items-center justify-between text-[11px] font-semibold tracking-tight text-zinc-600 mb-2.5 px-1">
                    <span className="text-emerald-700 font-bold">VietQR</span>
                    <span>NAPAS 247 · Quét mọi App Ngân hàng</span>
                  </div>
                  {qrDataUrl ? (
                    <img
                      src={qrDataUrl}
                      alt={`Mã VietQR thanh toán ${AMOUNT_DISPLAY} với nội dung ${orderCode}`}
                      className="w-44 h-44 sm:w-48 sm:h-48 mx-auto rounded-lg"
                    />
                  ) : (
                    <div className="w-44 h-44 sm:w-48 sm:h-48 rounded-lg bg-zinc-100 flex items-center justify-center text-xs text-zinc-500">
                      Đang tạo mã QR...
                    </div>
                  )}
                </div>

                <div className="mt-3 text-center">
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Số tiền cần thanh toán
                  </p>
                  <p className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-400 tabular-nums mt-0.5">
                    {AMOUNT_DISPLAY}
                  </p>
                </div>
              </div>

              {/* Structured Bank Details */}
              <div className="border-t border-b border-zinc-200/80 dark:border-zinc-800 divide-y divide-zinc-200/70 dark:divide-zinc-800 text-sm">
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <span className="text-zinc-500 dark:text-zinc-400 shrink-0">Ngân hàng</span>
                  <span className="font-medium text-zinc-800 dark:text-zinc-100 text-right">
                    {BANK_NAME}
                  </span>
                </div>

                <div className="py-2.5 flex items-center justify-between gap-4">
                  <span className="text-zinc-500 dark:text-zinc-400 shrink-0">Chủ tài khoản</span>
                  <span className="font-medium text-zinc-800 dark:text-zinc-100 text-right">
                    {ACCOUNT_HOLDER}
                  </span>
                </div>

                <div className="py-2.5 flex items-center justify-between gap-4">
                  <span className="text-zinc-500 dark:text-zinc-400 shrink-0">Số tài khoản</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-semibold text-zinc-800 dark:text-zinc-100 tabular-nums">
                      {ACCOUNT_NUMBER}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy('account', ACCOUNT_NUMBER_RAW)}
                      className="min-h-[34px] px-2.5 rounded-lg text-xs font-medium text-zinc-600 hover:text-zinc-900 bg-zinc-100 hover:bg-zinc-200/80 dark:text-zinc-300 dark:bg-zinc-800 dark:hover:bg-zinc-700 transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                    >
                      {copiedField === 'account' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                          <span>Đã chép</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Chép</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="py-2.5 flex items-center justify-between gap-4">
                  <span className="text-zinc-500 dark:text-zinc-400 shrink-0">Nội dung CK</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                      {orderCode}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy('memo', orderCode)}
                      className="min-h-[34px] px-2.5 rounded-lg text-xs font-medium text-zinc-600 hover:text-zinc-900 bg-zinc-100 hover:bg-zinc-200/80 dark:text-zinc-300 dark:bg-zinc-800 dark:hover:bg-zinc-700 transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                    >
                      {copiedField === 'memo' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                          <span>Đã chép</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Chép</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="py-2.5 flex items-center justify-between gap-4">
                  <span className="text-zinc-500 dark:text-zinc-400 shrink-0">Số tiền</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-semibold text-zinc-800 dark:text-zinc-100 tabular-nums">
                      {AMOUNT_DISPLAY}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy('amount', AMOUNT_RAW)}
                      className="min-h-[34px] px-2.5 rounded-lg text-xs font-medium text-zinc-600 hover:text-zinc-900 bg-zinc-100 hover:bg-zinc-200/80 dark:text-zinc-300 dark:bg-zinc-800 dark:hover:bg-zinc-700 transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                    >
                      {copiedField === 'amount' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                          <span>Đã chép</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Chép</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2.5 text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <p>
                  Chế độ mô phỏng cổng VietQR (SePay / Casso): Bạn có thể nhấn nút xác nhận bên dưới để trải nghiệm quy trình đối soát tự động và mở khóa ngay bản Pro.
                </p>
              </div>
            </>
          )}
        </div>

        {/* Footer CTA */}
        {verifyState !== 'verified' && (
          <div className="p-6 pt-3 border-t border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/90">
            <button
              type="button"
              onClick={handleConfirmPaid}
              disabled={verifyState === 'verifying'}
              className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 active:scale-[0.99] text-white font-semibold text-sm transition-all flex items-center justify-center gap-2 disabled:opacity-75 whitespace-nowrap"
            >
              {verifyState === 'verifying' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Đang đối soát giao dịch VietQR...</span>
                </>
              ) : (
                <span>Xác nhận đã thanh toán {AMOUNT_DISPLAY}</span>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
