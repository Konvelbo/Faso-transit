// Exact organic notched SVG masks & background paths matching theplaya.solutions

function svgDataUrl(svg: string): string {
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}

// 1. Hero Main Visual Stage Mask (1360x570 desktop, 355x554 mobile)
export const HERO_MASK_DESKTOP = svgDataUrl(
  `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 1360 570" preserveAspectRatio="none"><path fill="#000" d="M0 260.383V60C0 26.863 26.863 0 60 0h320.905c32.165 0 58.241 26.076 58.241 58.241v4.27a6.009 6.009 0 1 0 12.017 0v-4.27C451.163 26.076 477.239 0 509.405 0H1300c33.14 0 60 26.863 60 60v450c0 33.137-26.86 60-60 60H706.037c-32.632 0-59.086-26.453-59.086-59.085v-3.417a7.01 7.01 0 0 0-7.01-7.01 7.01 7.01 0 0 0-7.01 7.01v3.417c0 32.632-26.454 59.085-59.086 59.085H60c-33.137 0-60-26.863-60-60V390.211C0 358.062 26.062 332 58.21 332h12.701a6.703 6.703 0 0 0 0-13.406h-12.7C26.06 318.594 0 292.532 0 260.383"/></svg>`,
)

export const HERO_MASK_MOBILE = svgDataUrl(
  `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 355 554" preserveAspectRatio="none"><path fill="#000" d="M246.377 554H325c16.569 0 30-13.431 30-30V304c0-16.569-13.431-30-30-30h-8.93a3.744 3.744 0 1 1 0-7.489H325c16.569 0 30-13.431 30-30V30c0-16.568-13.431-30-30-30H30C13.432 0 0 13.431 0 30v321.563c0 16.569 13.431 30 30 30h8.924a4.369 4.369 0 0 1 0 8.737H30c-16.568 0-30 13.431-30 30V524c0 16.569 13.432 30 30 30z"/></svg>`,
)

// 2. Interlocked Hero Countdown Masks (Top 400x158 & Bottom 400x102)
export const COUNTDOWN_TOP_DESKTOP = svgDataUrl(
  `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 400 158" preserveAspectRatio="none"><path fill="#000" d="M0 113.829V14C0 6.268 6.268 0 14 0h372c7.732 0 14 6.268 14 14v130c0 7.732-6.268 14-14 14h-9.864c-6.979 0-12.636-5.657-12.636-12.636v-7.386a5.25 5.25 0 1 0-10.5 0v7.386c0 6.979-5.657 12.636-12.636 12.636H14c-7.732 0-14-6.268-14-14z"/></svg>`,
)

export const COUNTDOWN_TOP_MOBILE = svgDataUrl(
  `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 307 128" preserveAspectRatio="none"><path fill="#000" d="M0 83.829V14C0 6.268 6.268 0 14 0h279c7.732 0 14 6.268 14 14v100c0 7.732-6.268 14-14 14h-12.364c-6.979 0-12.636-5.657-12.636-12.636v-8.386a4.25 4.25 0 0 0-8.5 0v8.386c0 6.979-5.657 12.636-12.636 12.636H14c-7.732 0-14-6.268-14-14z"/></svg>`,
)

export const COUNTDOWN_BOTTOM_DESKTOP = svgDataUrl(
  `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 400 102" preserveAspectRatio="none"><path fill="#000" d="M0 44.171V88c0 7.732 6.268 14 14 14h372c7.732 0 14-6.268 14-14V14c0-7.732-6.268-14-14-14h-12.781a9.72 9.72 0 0 0-9.719 9.719v.303a5.25 5.25 0 1 1-10.5 0V9.72c0-5.37-4.351-9.72-9.719-9.72H14C6.268 0 0 6.268 0 14z"/></svg>`,
)

export const COUNTDOWN_BOTTOM_MOBILE = svgDataUrl(
  `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 307 85" preserveAspectRatio="none"><path fill="#000" d="M0 44.171V71c0 7.732 6.268 14 14 14h279c7.732 0 14-6.268 14-14V14c0-7.732-6.268-14-14-14h-15.781a9.72 9.72 0 0 0-9.719 9.719v1.303a4.25 4.25 0 0 1-8.5 0V9.72c0-5.37-4.351-9.72-9.719-9.72H14C6.268 0 0 6.268 0 14z"/></svg>`,
)

// 3. 3-Step Process Card Masks (380x408 desktop, 355x355 mobile)
export const PROCESS_MASKS_DESKTOP = [
  svgDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 380 408" preserveAspectRatio="none"><path fill="#000" d="M0 156.215V30C0 13.431 13.431 0 30 0h320c16.569 0 30 13.431 30 30v118.233a33.228 33.228 0 0 1-12.725 26.148l-2.182 1.711c-17.974 14.093-17.719 41.391.516 55.146A36.176 36.176 0 0 1 380 260.12V378c0 16.569-13.431 30-30 30H30c-16.569 0-30-13.431-30-30V252.743C0 230.794 17.794 213 39.743 213h6.383a8.52 8.52 0 0 0 0-17.042h-6.383C17.793 195.958 0 178.164 0 156.215Z"/></svg>`,
  ),
  svgDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 380 408" preserveAspectRatio="none"><path fill="#000" d="M0 147.706V30C0 13.431 13.431 0 30 0h320c16.569 0 30 13.431 30 30v118.34a33.417 33.417 0 0 1-12.544 26.097l-2.159 1.728c-17.709 14.165-17.455 41.181.517 55.011A36.364 36.364 0 0 1 380 259.994V378c0 16.569-13.431 30-30 30H30c-16.569 0-30-13.431-30-30V258.858a31.838 31.838 0 0 1 13.822-26.251c20.25-13.9 20.522-43.701.527-57.967l-.756-.539A32.426 32.426 0 0 1 0 147.706Z"/></svg>`,
  ),
  svgDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 380 408" preserveAspectRatio="none"><path fill="#000" d="M380 251.785V378c0 16.569-13.431 30-30 30H30c-16.569 0-30-13.432-30-30V259.767a33.228 33.228 0 0 1 12.725-26.148l2.182-1.711c17.974-14.093 17.719-41.391-.516-55.146A36.177 36.177 0 0 1 0 147.88V30C0 13.431 13.431 0 30 0h320c16.569 0 30 13.431 30 30v125.257C380 177.206 362.206 195 340.257 195h-6.383a8.521 8.521 0 0 0 0 17.042h6.383c21.949 0 39.743 17.794 39.743 39.743Z"/></svg>`,
  ),
] as const

export const PROCESS_MASKS_MOBILE = [
  svgDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 355 355" preserveAspectRatio="none"><path fill="#000" d="M325 0c16.569 0 30 13.431 30 30v295c0 16.569-13.431 30-30 30h-98.635a28.37 28.37 0 0 1-22.911-11.639l-1.439-1.97c-12.03-16.472-36.685-16.246-48.411.444A30.97 30.97 0 0 1 128.266 355H30c-16.569 0-30-13.431-30-30V30C0 13.431 13.431 0 30 0z"/></svg>`,
  ),
  svgDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 355 355" preserveAspectRatio="none"><path fill="#000" d="M226.848 0H325c16.569 0 30 13.431 30 30v295c0 16.569-13.431 30-30 30h-98.733a28.52 28.52 0 0 1-22.866-11.478l-1.452-1.95c-12.097-16.236-36.493-16.011-48.288.445A31.1 31.1 0 0 1 128.382 355H30c-16.569 0-30-13.431-30-30V30C0 13.431 13.431 0 30 0h99.393c9.322 0 18 4.752 23.021 12.606 11.813 18.48 38.724 18.719 50.863.45l.433-.65A27.78 27.78 0 0 1 226.848 0"/></svg>`,
  ),
  svgDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 355 355" preserveAspectRatio="none"><path fill="#000" d="M30 355c-16.569 0-30-13.432-30-30V30C0 13.431 13.431 0 30 0h98.635a28.37 28.37 0 0 1 22.911 11.639l1.439 1.97c12.03 16.472 36.685 16.246 48.411-.444A30.97 30.97 0 0 1 226.735 0H325c16.569 0 30 13.431 30 30v295c0 16.569-13.431 30-30 30z"/></svg>`,
  ),
] as const

// 4. Final Booking Banner Mask (1360x634 desktop, 355x574 mobile)
export const BOOKING_MASK_DESKTOP = svgDataUrl(
  `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 1360 634" preserveAspectRatio="none"><path fill="#000" d="M0 80C0 35.817 35.817 0 80 0h353.357c46.033 0 83.35 37.317 83.35 83.35v17.835a7.81 7.81 0 1 0 15.62 0V83.349C532.327 37.317 569.644 0 615.677 0H1280c44.18 0 80 35.817 80 80v491.758c0 33.915-27.49 61.408-61.41 61.408h-201.14c-41.53 0-75.19-33.665-75.19-75.192v-9.985a6.725 6.725 0 0 0-6.73-6.724c-3.71 0-6.72 3.01-6.72 6.724v9.985c0 41.527-33.666 75.192-75.193 75.192H80c-44.183 0-80-35.817-80-80V80Z"/></svg>`,
)

export const BOOKING_MASK_MOBILE = svgDataUrl(
  `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 355 574" preserveAspectRatio="none"><path fill="#000" d="M325 574c16.569 0 30-13.431 30-30V30c0-16.569-13.431-30-30-30h-52.563c-12.253 0-22.187 9.934-22.187 22.188V40.5a3.875 3.875 0 0 1-7.75 0V22.187C242.5 9.934 232.566 0 220.312 0H30C13.431 0 0 13.431 0 30v381.563c0 16.569 13.431 30 30 30h8.924a4.369 4.369 0 0 1 0 8.737H30c-16.569 0-30 13.431-30 30V544c0 16.569 13.431 30 30 30z"/></svg>`,
)

// 5. Inline Notched Card SVGs (Solutions 670x536, Charts 900x460, Custom 1360x426)
export function SolutionCardBgSvg({ fill }: { fill: string }) {
  return (
    <>
      <svg
        className="p-solution-svg p-solution-svg--desktop"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 670 536"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill={fill}
          d="M670 66.473V467.866C670 505.495 639.495 536 601.866 536H370.954c-26.409 0-47.818-21.409-47.818-47.817v-4.274a6.352 6.352 0 0 0-6.352-6.352 6.352 6.352 0 0 0-6.352 6.352v4.274c0 26.408-21.409 47.817-47.817 47.817H60.978C27.3 536 0 508.699 0 475.022V57.866C0 25.907 25.907 0 57.866 0h308.64c34.99 0 63.356 28.365 63.356 63.356v6.498a7.58 7.58 0 1 0 15.161 0v-6.498C445.023 28.366 473.388 0 508.378 0h95.149C640.239 0 670 29.76 670 66.473Z"
        />
      </svg>
      <svg
        className="p-solution-svg p-solution-svg--mobile"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 353 370"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="#ffffff"
          d="M353 30v310c0 16.569-13.431 30-30 30H30c-16.569 0-30-13.431-30-30V30C0 13.431 13.431 0 30 0h167.424c16.047 0 29.055 13.008 29.055 29.055v3.754a3.994 3.994 0 0 0 7.988 0v-3.754C234.467 13.008 247.476 0 263.522 0H323c16.569 0 30 13.431 30 30Z"
        />
      </svg>
    </>
  )
}

export function ChartsNotchedBgSvg() {
  return (
    <>
      <svg
        className="p-charts-svg p-charts-svg--desktop"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 900 460"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="#F6F6F6"
          d="M0 130.492V60C0 26.863 26.863 0 60 0h274.957c33.137 0 60 26.863 60 60v8.092a4.828 4.828 0 0 0 9.657 0V60c0-33.137 26.863-60 60-60H840c33.137 0 60 26.863 60 60v340c0 33.137-26.863 60-60 60H327.172c-31.095 0-56.303-25.207-56.303-56.302v-.802a4.829 4.829 0 1 0-9.657 0v.802c0 31.095-25.207 56.302-56.302 56.302H60c-33.137 0-60-26.863-60-60V252.592c0-30.545 24.762-55.306 55.306-55.306a5.531 5.531 0 0 0 5.53-5.531v-.426a5.53 5.53 0 0 0-5.53-5.531C24.762 185.798 0 161.037 0 130.492Z"
        />
      </svg>
      <svg
        className="p-charts-svg p-charts-svg--mobile"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 349 366"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="#F6F6F6"
          d="M228.036 0H329c11.046 0 20 8.954 20 20v326c0 11.046-8.954 20-20 20H20c-11.046 0-20-8.954-20-20v-81.557c0-11.046 8.954-20 20-20h11.936a4.221 4.221 0 0 0 0-8.443H20c-11.046 0-20-8.954-20-20V20C0 8.954 8.954 0 20 0h160.32c11.046 0 20 8.954 20 20v5.45a3.858 3.858 0 0 0 7.716 0V20c0-11.046 8.954-20 20-20Z"
        />
      </svg>
    </>
  )
}

export function CustomNotchedBgSvg() {
  return (
    <>
      <svg
        className="p-custom-svg p-custom-svg--desktop"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 1360 426"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="#F6F6F6"
          d="M0 386V40C0 17.909 17.909 0 40 0h690.627c38.452 0 69.624 31.172 69.624 69.624v9.479a5.993 5.993 0 1 0 11.986 0v-9.48C812.237 31.173 843.409 0 881.861 0H1320c22.09 0 40 17.909 40 40v346c0 22.091-17.91 40-40 40H40c-22.091 0-40-17.909-40-40Z"
        />
      </svg>
      <div className="p-custom-svg-mobile" aria-hidden="true">
        <svg
          className="w-full h-auto block flex-none"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 353 176"
          preserveAspectRatio="none"
        >
          <path
            fill="#F6F6F6"
            d="M353 176V30c0-16.569-13.431-30-30-30h-58.533c-16.568 0-30 13.431-30 30v5.793a3.994 3.994 0 1 1-7.988 0V30c0-16.569-13.431-30-30-30H30C13.431 0 0 13.431 0 30v146h353Z"
          />
        </svg>
        <div className="bg-[#F6F6F6] flex-1" />
        <svg
          className="w-full h-auto block flex-none"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 353 46"
          preserveAspectRatio="none"
        >
          <path
            fill="#F6F6F6"
            fillRule="evenodd"
            d="M0 0v16c0 16.569 13.431 30 30 30h293c16.569 0 30-13.431 30-30V0H0Z"
            clipRule="evenodd"
          />
        </svg>
      </div>
    </>
  )
}

export function PlayaConnectorArrowSvg({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 33 32"
      fill="none"
      aria-hidden="true"
    >
      <path
        stroke="currentColor"
        strokeWidth="2"
        d="M0 16h31M18 1l13 15-13 15"
      />
    </svg>
  )
}

export function PlayaConnectorArrowDownSvg({
  className = '',
}: {
  className?: string
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 33"
      fill="none"
      aria-hidden="true"
    >
      <path
        stroke="currentColor"
        strokeWidth="2"
        d="M16 0v31M1 18l15 13 15-13"
      />
    </svg>
  )
}

export function PlayaFooterCircleArrowSvg({
  className = '',
}: {
  className?: string
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="90" cy="90" r="90" fill="currentColor" />
      <path
        stroke="#000"
        strokeWidth="3.163"
        d="M65 89.724h49.029M93.469 66l20.56 23.724-20.56 23.724"
      />
    </svg>
  )
}
