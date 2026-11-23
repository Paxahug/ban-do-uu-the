import { useEffect, useId, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { ArrowDownToLine, ArrowLeft, ArrowRight, Check, Compass, Link2, X } from 'lucide-react';
import type { BetaViewProps } from '../beta/view';
import { BetaResultCard } from './BetaResultCard';
import './beta-view.css';

const dimensionNames: Readonly<Record<string, string>> = {
  creative: 'Sáng tạo',
  logic: 'Tư duy logic',
  social: 'Giao tiếp',
  intrapersonal: 'Thấu hiểu bản thân',
  execution: 'Thực thi',
  intuition: 'Trực giác',
};

type OfferProps = Pick<BetaViewProps, 'offerSample' | 'interest' | 'onInterest' | 'onOfferVisible'>;

function BetaOffer({ offerSample, interest, onInterest, onOfferVisible }: OfferProps) {
  const offer = useRef<HTMLElement>(null);
  const callback = useRef(onOfferVisible);
  const announced = useRef(false);
  const titleId = useId();

  useEffect(() => {
    callback.current = onOfferVisible;
  }, [onOfferVisible]);

  useEffect(() => {
    if (!offer.current || announced.current) return;
    const element = offer.current;

    function announce() {
      if (announced.current) return;
      announced.current = true;
      callback.current();
    }

    const checkViewport = () => {
      const bounds = element.getBoundingClientRect();
      if (bounds.width > 0 && bounds.height > 0 && bounds.bottom > 0 && bounds.right > 0
        && bounds.top < window.innerHeight && bounds.left < window.innerWidth) {
        announce();
      }
    };

    checkViewport();
    if (announced.current) return;

    if (typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting && entry.intersectionRatio > 0)) {
          observer.disconnect();
          announce();
        }
      });
      observer.observe(element);
      return () => observer.disconnect();
    }

    window.addEventListener('scroll', checkViewport, { capture: true, passive: true });
    window.addEventListener('resize', checkViewport);
    return () => {
      window.removeEventListener('scroll', checkViewport, true);
      window.removeEventListener('resize', checkViewport);
    };
  }, []);

  return (
    <section ref={offer} className="beta-offer" aria-labelledby={titleId}>
      <p className="beta-kicker">Đọc thử báo cáo</p>
      <h2 id={titleId}>Áp dụng ưu thế vào công việc</h2>
      <div className="beta-excerpt">
        <h3>{offerSample.title}</h3>
        <p>{offerSample.summary}</p>
        {offerSample.days.length > 0 && <ul>{offerSample.days.map((day, index) => <li key={index}>{day}</li>)}</ul>}
      </div>
      <div className="beta-price"><span>Giá dự kiến</span><strong>19.000đ</strong></div>
      <p className="beta-offer-note">Bản thử nghiệm chỉ ghi nhận sự quan tâm. Không thu tiền.</p>
      <button type="button" className="beta-button beta-button--accent" onClick={onInterest}
        disabled={interest === 'pending' || interest === 'saved'}>
        {interest === 'pending' ? 'Đang ghi nhận…' : interest === 'saved' ? 'Đã ghi nhận' : interest === 'error' ? 'Thử gửi lại' : 'Tôi quan tâm báo cáo 19.000đ'}
        {interest === 'saved' ? <Check aria-hidden="true" size={19} /> : <ArrowRight aria-hidden="true" size={19} />}
      </button>
      <div className="beta-feedback" role="status">
        {interest === 'saved' && 'Cảm ơn bạn đã quan tâm đến báo cáo.'}
        {interest === 'error' && 'Chưa ghi nhận được. Bạn có thể thử lại.'}
      </div>
    </section>
  );
}

type ResultProps = Pick<BetaViewProps, 'profile' | 'leaders' | 'shareUrl' | 'onDownload' | 'onShare'> & OfferProps & {
  headingId: string;
  heading: RefObject<HTMLHeadingElement | null>;
};

function BetaResult({ profile, leaders, shareUrl, onDownload, onShare, headingId, heading, ...offer }: ResultProps) {
  const card = useRef<HTMLCanvasElement>(null);
  const linkInput = useRef<HTMLInputElement>(null);
  const [exporting, setExporting] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [showLink, setShowLink] = useState(false);

  useEffect(() => {
    if (showLink) {
      linkInput.current?.focus();
      linkInput.current?.select();
    }
  }, [showLink]);

  const downloadCard = async () => {
    const canvas = card.current;
    if (!canvas || exporting) return;
    setExporting(true);
    setFeedback('');

    try {
      const png = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/png'));
      if (!png) throw new Error('Missing PNG');
      const url = URL.createObjectURL(png);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'ban-do-uu-the.png';
      document.body.append(anchor);
      try {
        anchor.click();
      } finally {
        anchor.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
      }
      setFeedback('Ảnh PNG đã sẵn sàng để lưu.');
      onDownload();
    } catch {
      setFeedback('Chưa tạo được ảnh PNG. Bạn có thể thử lại.');
    } finally {
      setExporting(false);
    }
  };

  const shareLink = async () => {
    if (sharing) return;
    setSharing(true);
    setFeedback('');
    setShowLink(false);

    try {
      try {
        await navigator.clipboard.writeText(shareUrl);
        setFeedback('Đã sao chép liên kết trắc nghiệm.');
      } catch {
        await navigator.share({ url: shareUrl });
        setFeedback('Đã chuyển liên kết để chia sẻ.');
      }
      onShare();
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) {
        setFeedback('Bạn có thể sao chép liên kết trực tiếp từ ô bên dưới.');
        setShowLink(true);
      }
    } finally {
      setSharing(false);
    }
  };

  if (!profile) {
    return <h1 id={headingId} ref={heading} tabIndex={-1}>Kết quả chưa sẵn sàng</h1>;
  }

  return (
    <div className="beta-result">
      <section aria-labelledby={headingId}>
        <p className="beta-kicker">Kết quả của bạn</p>
        <h1 id={headingId} ref={heading} tabIndex={-1}>{profile.title}</h1>
        <p className="beta-tagline">{profile.tagline}</p>
        {leaders.length > 0 && (
          <ul className="beta-leaders" aria-label="Ưu thế nổi bật">
            {leaders.map(leader => <li key={leader}>{dimensionNames[leader] ?? leader}</li>)}
          </ul>
        )}
        <p className="beta-copy">{profile.description}</p>
        <div className="beta-action">
          <h2>Một việc bạn có thể thử</h2>
          <p>{profile.action}</p>
        </div>
      </section>

      <section className="beta-sharing" aria-label="Chia sẻ kết quả">
        <h2>Thẻ ưu thế của bạn</h2>
        <BetaResultCard title={profile.title} tagline={profile.tagline} canvas={card} />
        <div className="beta-share-actions">
          <button type="button" className="beta-button beta-button--primary" disabled={exporting} onClick={downloadCard}>
            <ArrowDownToLine aria-hidden="true" size={18} /> {exporting ? 'Đang tạo ảnh…' : 'Tải ảnh PNG'}
          </button>
          <button type="button" className="beta-button beta-button--secondary" disabled={sharing} onClick={shareLink}>
            <Link2 aria-hidden="true" size={18} /> Sao chép liên kết
          </button>
        </div>
        <p className="beta-feedback" role="status">{feedback}</p>
        {showLink && <input ref={linkInput} className="beta-share-link" type="text" aria-label="Liên kết trắc nghiệm" value={shareUrl} readOnly />}
      </section>

      <BetaOffer {...offer} />
    </div>
  );
}

export function BetaView(props: BetaViewProps) {
  const { screen, saved, oldVersion, question, position, total, selected, onStart, onResume, onExit, onPrevious, onSelect, onNext } = props;
  const headingId = useId();
  const heading = useRef<HTMLHeadingElement>(null);
  const location = screen === 'question' ? question.id : screen;
  const previousLocation = useRef(location);

  useEffect(() => {
    if (previousLocation.current === location) return;
    previousLocation.current = location;
    window.scrollTo({ top: 0, behavior: 'instant' });
    heading.current?.focus({ preventScroll: true });
  }, [location]);

  return (
    <div className="beta-view" lang="vi">
      <header className="beta-header">
        <span className="beta-brand"><Compass aria-hidden="true" size={22} /> Bản Đồ Ưu Thế</span>
        {screen !== 'landing' && (
          <button type="button" className="beta-exit" onClick={onExit}>
            <X aria-hidden="true" size={17} /> Về trang đầu
          </button>
        )}
      </header>

      <main className="beta-main" aria-labelledby={headingId}>
        {screen === 'landing' && (
          <section className="beta-landing">
            <div className="beta-hero-art" aria-hidden="true">
              <div className="beta-orbit beta-orbit--outer" />
              <div className="beta-orbit beta-orbit--inner" />
              <Compass size={86} strokeWidth={1} />
            </div>
            <p className="beta-kicker">Trắc nghiệm miễn phí · {total} tình huống</p>
            <h1 id={headingId} ref={heading} tabIndex={-1}>Bạn có thể bắt đầu <em>từ ưu thế nào?</em></h1>
            <p className="beta-copy">Chọn cách bạn thường xử lý 12 tình huống công việc. Sau khoảng 3 phút, bạn sẽ có kết quả và một gợi ý để thử trong tuần này.</p>
            <div className="beta-landing-actions">
              {saved && (
                <button type="button" className="beta-button beta-button--primary" onClick={onResume}>
                  {saved === 'result' ? 'Xem lại kết quả' : 'Tiếp tục bài đang làm'} <ArrowRight aria-hidden="true" size={19} />
                </button>
              )}
              <button type="button" className={`beta-button ${saved ? 'beta-button--secondary' : 'beta-button--primary'}`} onClick={onStart}>
                {saved ? 'Làm bài mới' : 'Làm quiz miễn phí'} {!saved && <ArrowRight aria-hidden="true" size={19} />}
              </button>
            </div>
            {oldVersion && <p className="beta-notice" role="status">Bài trắc nghiệm đã có phiên bản mới. Bạn có thể bắt đầu lại với bộ câu hỏi mới.</p>}
            <p className="beta-landing-note">Không cần tài khoản</p>
          </section>
        )}

        {screen === 'question' && (
          <form className="beta-quiz" onSubmit={event => { event.preventDefault(); if (selected !== undefined) onNext(); }}>
            <div className="beta-progress">
              <p className="beta-kicker">Câu {position} / {total}</p>
              <progress aria-label="Tiến độ trắc nghiệm" aria-valuetext={`Câu ${position} trên ${total}`} value={position} max={total} />
            </div>
            <h1 id={headingId} ref={heading} tabIndex={-1}>{question.prompt}</h1>
            <fieldset className="beta-options" aria-labelledby={headingId}>
              {question.options.map((option, index) => (
                <label className="beta-option" key={`${question.id}-${option.id}`}>
                  <input type="radio" name={`beta-answer-${headingId}`} value={option.id} checked={selected === option.id} onChange={() => onSelect(option.id)} />
                  <span className="beta-option-letter" aria-hidden="true">{'ABCD'[index]}</span>
                  <span>{option.text}</span>
                  <Check className="beta-option-check" aria-hidden="true" size={18} />
                </label>
              ))}
            </fieldset>
            <div className="beta-quiz-actions">
              {position > 1 && <button type="button" className="beta-button beta-button--secondary" onClick={onPrevious}>
                <ArrowLeft aria-hidden="true" size={18} /> Câu trước
              </button>}
              <button type="submit" className="beta-button beta-button--primary" disabled={selected === undefined}>
                {position === total ? 'Xem kết quả' : 'Câu tiếp theo'} <ArrowRight aria-hidden="true" size={19} />
              </button>
            </div>
          </form>
        )}

        {screen === 'result' && (
          <BetaResult profile={props.profile} leaders={props.leaders} shareUrl={props.shareUrl} onDownload={props.onDownload}
            onShare={props.onShare} offerSample={props.offerSample} interest={props.interest} onInterest={props.onInterest}
            onOfferVisible={props.onOfferVisible} headingId={headingId} heading={heading} />
        )}
      </main>
    </div>
  );
}
