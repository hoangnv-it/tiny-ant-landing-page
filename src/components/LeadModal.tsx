import { useEffect, useRef, useState, type FormEvent } from 'react'
import Button from './Button'
import Icon from './icons'
import Img from './Img'
import { art } from './art'
import { isValidPhone, normalizePhone, readSource, sendLead } from '../lib/lead'
import { LEAD_OPEN_EVENT, type LeadOpenDetail } from '../lib/leadModal'
import { lockScroll, unlockScroll } from '../lib/scrollLock'
import { createTurnstile } from '../lib/turnstile'
import { contact, leadForm as t, privacyPath } from '../content/vi'

const SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY
// Phải khớp thời gian hiệu ứng đóng dài nhất trong index.css (.lead-dialog, mobile 200ms)
const CLOSE_MS = 220

type Status = 'idle' | 'submitting' | 'success' | 'error'

// Ô nhập như app: viền line-strong, bo 12px, focus viền brand.
const inputClass =
  'min-h-12 w-full min-w-0 rounded-xl border border-line-strong bg-white px-4 text-ink placeholder:text-ink-3 focus:border-brand focus:ring-2 focus:ring-brand-soft focus-visible:outline-none aria-invalid:border-danger aria-invalid:ring-danger-soft'
const rowClass = 'flex flex-col gap-1.5'
const labelClass = 'text-sm font-semibold text-ink'

/**
 * Pop-up đăng ký demo dùng chung cho mọi trang (đặt trong Layout).
 * <dialog> + showModal(): trình duyệt lo giữ focus trong pop-up, phím Esc, làm trơ phần nền.
 * Không có JS: các link #dang-ky vẫn cuộn tới khối CTA (có cách liên hệ trực tiếp).
 */
export default function LeadModal() {
  const [phone, setPhone] = useState('')
  const [touched, setTouched] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const dialogRef = useRef<HTMLDialogElement>(null)
  const phoneRef = useRef<HTMLInputElement>(null)
  const nameRef = useRef<HTMLInputElement>(null)
  const tsRef = useRef<HTMLDivElement>(null)
  const turnstile = useRef(SITE_KEY ? createTurnstile(SITE_KEY) : null)
  const position = useRef('link')
  const returnFocus = useRef<HTMLElement | null>(null)
  const closeTimer = useRef<number>()

  const valid = isValidPhone(phone)
  const error = !touched || valid ? '' : phone.trim() ? t.phoneInvalid : t.phoneRequired

  function open({ position: pos, phone: presetPhone }: LeadOpenDetail) {
    const dialog = dialogRef.current
    if (!dialog) return
    position.current = pos
    window.clearTimeout(closeTimer.current)
    if (presetPhone !== undefined) {
      setPhone(presetPhone)
      setTouched(presetPhone.trim() !== '')
    }
    if (!dialog.open) {
      returnFocus.current = document.activeElement as HTMLElement | null
      dialog.showModal()
      lockScroll()
      // Đọc layout để trình duyệt áp trạng thái đóng trước, rồi mới bật [data-open] cho có hiệu ứng
      void dialog.offsetWidth
      dialog.dataset.open = ''
      if (tsRef.current) turnstile.current?.mount(tsRef.current).catch(() => {})
    }
    // SĐT điền sẵn đã hợp lệ thì đưa con trỏ tới ô tiếp theo
    const target = presetPhone && isValidPhone(presetPhone) ? nameRef.current : phoneRef.current
    target?.focus()
  }

  function close() {
    const dialog = dialogRef.current
    if (!dialog?.open) return
    delete dialog.dataset.open
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => dialog.close(), CLOSE_MS)
  }

  // Sau khi đóng thật: mở lại cuộn trang, trả focus về nút đã bấm
  function onClosed() {
    unlockScroll()
    returnFocus.current?.focus?.({ preventScroll: true })
  }

  // Mọi link tới #dang-ky (header, hero, menu, trang khác) -> mở pop-up thay vì cuộn
  useEffect(() => {
    readSource() // lưu UTM ngay khi vào trang
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href*="#dang-ky"]') as HTMLAnchorElement | null
      if (!a || a.hash !== '#dang-ky' || e.defaultPrevented || e.button !== 0) return
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return // mở tab mới: để trình duyệt xử lý
      e.preventDefault()
      open({ position: a.dataset.position ?? 'link' })
    }
    const onOpenEvent = (e: Event) => open((e as CustomEvent<LeadOpenDetail>).detail)
    document.addEventListener('click', onClick)
    window.addEventListener(LEAD_OPEN_EVENT, onOpenEvent)
    // Vào thẳng /#dang-ky (link chia sẻ, từ trang khác): mở pop-up ở frame sau (trang đã hydrate xong),
    // bỏ hash để tải lại trang không tự mở nữa
    let frame = 0
    if (location.hash === '#dang-ky') {
      history.replaceState(null, '', location.pathname + location.search)
      frame = requestAnimationFrame(() => open({ position: 'link' }))
    }
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('click', onClick)
      window.removeEventListener(LEAD_OPEN_EVENT, onOpenEvent)
    }
  }, [])

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setTouched(true)
    if (!valid) {
      phoneRef.current?.focus()
      return
    }
    const data = new FormData(e.currentTarget)
    const field = (k: string) => String(data.get(k) ?? '').trim()

    // Bot điền trường bẫy: giả như thành công, không gửi gì
    if (field('website')) {
      setStatus('success')
      return
    }

    setStatus('submitting')
    try {
      let turnstileToken = ''
      if (turnstile.current && tsRef.current) {
        turnstileToken = (await turnstile.current.getToken(tsRef.current)) ?? ''
        if (!turnstileToken) throw new Error('Không lấy được mã Turnstile')
      }
      await sendLead({
        phone: normalizePhone(phone),
        name: field('name').slice(0, 120),
        center: field('center').slice(0, 160),
        website: '',
        turnstileToken,
        source: readSource(),
        position: position.current,
        page: location.pathname,
        createdAt: new Date().toISOString(),
      })
      setStatus('success')
    } catch (err) {
      console.error('[lead]', err)
      setStatus('error')
      turnstile.current?.reset()
    }
  }

  const submitting = status === 'submitting'

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="lead-title"
      aria-describedby="lead-lead"
      onCancel={(e) => {
        e.preventDefault() // Esc: đóng có hiệu ứng thay vì biến mất ngay
        close()
      }}
      onClose={onClosed}
      // Bấm ra vùng nền mờ (chính phần tử dialog, ngoài khung nội dung) để đóng
      onClick={(e) => e.target === e.currentTarget && close()}
      className="lead-dialog m-auto max-h-[min(92dvh,44rem)] w-[min(94vw,54rem)] max-w-none overflow-visible bg-transparent p-0 text-ink max-sm:mb-0 max-sm:max-h-[94dvh] max-sm:w-full"
    >
      <div className="relative grid max-h-[inherit] overflow-hidden rounded-panel bg-white shadow-floating max-sm:rounded-b-none md:grid-cols-[17rem_1fr]">
        {/* Kiến Nhỏ: dải trên cùng ở mobile, cột trái từ md */}
        <div className="flex items-center gap-4 bg-hero-sky/60 px-5 py-4 md:flex-col md:justify-center md:gap-6 md:px-6 md:text-center">
          <Img src={art['kien-laptop']} alt="" sizes="(min-width: 768px) 180px, 88px" className="h-16 w-auto md:h-36" />
          <p className="text-sm font-semibold text-ink">{t.sideNote}</p>
        </div>

        <div className="relative overflow-y-auto px-5 pt-6 pb-6 sm:px-8">

          <button
            type="button"
            onClick={close}
            aria-label={t.closeLabel}
            className="absolute top-2 right-2 grid size-11 place-items-center rounded-full text-ink hover:bg-row-hover"
          >
            <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" />
            </svg>
          </button>

          <h2 id="lead-title" className="pr-10 text-h3 font-bold lg:text-h3-lg">
            {t.title}
          </h2>
          <p id="lead-lead" className="mt-2 text-sm text-ink-2">
            {t.lead}
          </p>

          {status === 'success' ? (
            <div className="mt-6">
              <div className="flex items-center gap-4 rounded-panel border border-success/30 bg-success-soft p-4">
                <Img src={art['kien-reo']} alt="" sizes="64px" className="h-16 w-auto shrink-0" />
                <p role="status" className="flex gap-2 font-semibold text-ink">
                  <Icon name="checkCircle" className="size-6 shrink-0 text-success-ink" />
                  {t.success}
                </p>
              </div>
              <Button onClick={close} className="mt-5 w-full">
                {t.done}
              </Button>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              noValidate
              aria-busy={submitting}
              // Clarity không ghi lại nội dung ô nhập (SĐT, tên)
              data-clarity-mask="true"
              className="mt-5 flex flex-col gap-5"
            >
              <div className="flex flex-col gap-4">
                <div className={rowClass}>
                  <label htmlFor="lead-phone" className={labelClass}>
                    {t.phoneLabel}
                    <span aria-hidden="true" className="text-danger-ink">
                      {' '}*
                    </span>
                  </label>
                  <input
                    ref={phoneRef}
                    id="lead-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    placeholder={t.phonePlaceholder}
                    value={phone}
                    onChange={(e) => setPhone(e.currentTarget.value)}
                    onBlur={() => phone && setTouched(true)}
                    aria-invalid={error ? true : undefined}
                    aria-describedby="lead-phone-error"
                    className={inputClass}
                  />
                  <p
                    id="lead-phone-error"
                    aria-live="polite"
                    className="text-sm font-semibold text-danger-ink empty:hidden"
                  >
                    {error}
                  </p>
                </div>

                <div className={rowClass}>
                  <label htmlFor="lead-name" className={labelClass}>
                    {t.nameLabel}
                  </label>
                  <input
                    ref={nameRef}
                    id="lead-name"
                    name="name"
                    autoComplete="name"
                    maxLength={120}
                    placeholder={`${t.namePlaceholder} ${t.optional}`}
                    className={inputClass}
                  />
                </div>
                <div className={rowClass}>
                  <label htmlFor="lead-center" className={labelClass}>
                    {t.centerLabel}
                  </label>
                  <input
                    id="lead-center"
                    name="center"
                    autoComplete="organization"
                    maxLength={160}
                    placeholder={`${t.centerPlaceholder} ${t.optional}`}
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Honeypot: ẩn khỏi người dùng và trình đọc màn hình */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label htmlFor="lead-website">{t.honeypotLabel}</label>
                <input id="lead-website" name="website" tabIndex={-1} autoComplete="off" />
              </div>

              {/* Turnstile chế độ tự ẩn: trống trừ khi Cloudflare cần người dùng bấm */}
              <div ref={tsRef} className="empty:hidden" />

              {status === 'error' && (
                <p
                  role="alert"
                  className="rounded-card border border-danger/40 bg-white p-3 text-sm text-ink"
                >
                  {t.errorLead}{' '}
                  <a href={`tel:${contact.phone}`} className="font-semibold text-ink underline">
                    {contact.phoneDisplay}
                  </a>{' '}
                  {t.errorTail}
                </p>
              )}

              <Button type="submit" disabled={submitting} className="w-full disabled:opacity-70">
                {submitting ? t.submitting : t.submit}
              </Button>

              <p className="text-xs leading-relaxed text-ink-2">
                {t.consentLead} {/* Mở tab mới để không mất phần đang điền trong form */}
                <a
                  href={privacyPath}
                  target="_blank"
                  rel="noopener"
                  className="font-semibold text-ink underline"
                >
                  {t.consentLink}
                  <span className="sr-only"> {t.newTab}</span>
                </a>
                .
              </p>
            </form>
          )}
        </div>
      </div>
    </dialog>
  )
}
