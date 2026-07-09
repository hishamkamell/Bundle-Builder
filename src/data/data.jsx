export const Steps = [
  {
    id: "1",
    data: [
      {
        id: 1,
        name: "Wyze Cam v4",
        section: "cameras",
        price: 27.98,
        oldPrice: 35.98,
        save: 22,
        description: "The clearest Wyze Cam ever made.",
        image: "/imgs/cameras/cam1.png",
        variants: [
          { color: "White", image: "/imgs/cameras/cam1white.png" },
          { color: "Grey", image: "/imgs/cameras/cam1gray.png" },
          { color: "Black", image: "/imgs/cameras/cam1black.png" },
        ],
      },
      {
        id: 2,
        name: "Wyze Cam Pan v3",
        section: "cameras",
        save: 12,
        price: 34.98,
        oldPrice: 39.98,
        description: "360° pan and 180° tilt security camera.",
        image: "/imgs/cameras/cam2.png",
        variants: [
          { color: "White", image: "/imgs/cameras/cam2white.png" },
          { color: "Black", image: "/imgs/cameras/cam2black.png" },
        ],
      },
      {
        id: 3,
        name: "Wyze Cam Floodlight v2",
        section: "cameras",
        price: 69.98,
        save: 22,
        oldPrice: 89.98,
        description: "2K floodlight camera with 160° viewing angle.",
        image: "/imgs/cameras/cam3.png",
        variants: [
          { color: "White", image: "/imgs/cameras/cam3white.png" },
          { color: "Black", image: "/imgs/cameras/cam3black.png" },
        ],
      },
      {
        id: 4,
        name: "Wyze Duo Cam Doorbell",
        section: "cameras",
        price: 69.98,
        oldPrice: null,
        discount: 0,
        description: "Two cameras. Double porch protection.",
        image: "/imgs/cameras/cam4.png",
        variants: [],
      },
      {
        id: 5,
        name: "Wyze Battery Cam Pro",
        section: "cameras",
        price: 89.98,
        oldPrice: null,
        description: "2.5K HDR wire-free security camera.",
        image: "/imgs/cameras/cam5.png",
        variants: [
          { color: "White", image: "/imgs/cameras/cam5white.png" },
          { color: "Black", image: "/imgs/cameras/cam5black.png" },
        ],
      },
    ],
    section: "cameras",
    step: 1,
    total: 4,
    title: "Choose your cameras",
    img: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M6.66675 19.1666V15.8333"
          stroke="#6F7882"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13.3333 19.1666V15.8333"
          stroke="#6F7882"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17.5 19.1667L2.5 19.1667"
          stroke="#6F7882"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10 3.95831C11.7258 3.95831 13.125 5.35748 13.125 7.08331C13.125 8.80915 11.7258 10.2083 10 10.2083C8.27417 10.2083 6.875 8.80915 6.875 7.08331C6.875 5.35748 8.27417 3.95831 10 3.95831Z"
          stroke="#6F7882"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9.97925 12.5C9.80675 12.5 9.66675 12.64 9.66675 12.8125C9.66675 12.985 9.80675 13.125 9.97925 13.125C10.1517 13.125 10.2917 12.985 10.2917 12.8125C10.2917 12.64 10.1517 12.5 9.97925 12.5Z"
          fill="#6F7882"
          stroke="#6F7882"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x="2.625"
          y="0.75"
          width="14.75"
          height="14.75"
          rx="3.25"
          stroke="#6F7882"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    id: "2",
    data: [
      {
        id: 1,
        section: "plans",
        icon: "/imgs/plan.svg",
        name: "Unlimited",
        save: 27,
        noStepper: true,
        oldPrice: null,
        price: 9.99,
        oldPrice: 12.99,
        description: "Unlimited cloud recording.",
        image: "/imgs/plan1.png",
      },
      {
        id: 2,
        section: "plans",
        name: "Plus",
        icon: "/imgs/plan.svg",
        oldPrice: null,
        price: 3.99,
        noStepper: true,
        description: "AI detection for one camera.",
        image: "/imgs/plan2.png",
      },
      {
        id: 3,
        section: "plans",
        icon: "/imgs/plan.svg",
        name: "Free",
        noStepper: true,
        oldPrice: null,
        price: 0.0,
        description: "No subscription.",
        image: "/imgs/plan3.png",
      },
    ],
    title: "Choose your plan",
    section: "plans",
    step: 2,
    total: 4,
    img: <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3.89691 4.86531C3.89691 4.86531 2.64014 5.09172 2.64014 6.15624V13.9018C2.64014 18.0439 8.70116 22.6534 10.7614 24.0226C11.172 24.2981 11.7032 24.2981 12.1137 24.0226C14.174 22.6534 20.235 18.0439 20.235 13.9018V6.15624C20.235 5.09172 18.9783 4.86531 18.9783 4.86531L12.1669 2.71257C11.6919 2.56244 11.1832 2.56244 10.7083 2.71257L3.89691 4.86531Z" fill="#F0F0F0" />
      <path d="M5.41984 3.94548C5.44078 3.94158 5.46147 3.93641 5.4818 3.92998L12.2932 1.77724C12.6656 1.65954 13.0644 1.65954 13.4368 1.77724L20.2481 3.92998C20.2685 3.93641 20.2892 3.94158 20.3101 3.94548C20.311 3.94564 20.3118 3.9458 20.3126 3.94595L20.3123 3.94589L20.3116 3.94577L20.3106 3.94558L20.3132 3.94612C20.3175 3.94701 20.3258 3.9488 20.3374 3.9516C20.3609 3.95724 20.3972 3.96681 20.4421 3.98123C20.5338 4.01069 20.6508 4.05716 20.7632 4.12498C20.9873 4.26028 21.1321 4.43513 21.1321 4.70622V12.4518C21.1321 13.3565 20.7994 14.3254 20.2262 15.3145C19.6548 16.3005 18.8637 17.2731 17.9953 18.1751C16.2578 19.9797 14.2609 21.4503 13.2508 22.1215L13.249 22.1228C13.0156 22.2794 12.7143 22.2794 12.481 22.1228L12.4791 22.1215C11.4691 21.4503 9.47208 19.9797 7.73466 18.1751C6.86628 17.2731 6.07512 16.3005 5.50376 15.3145C4.93052 14.3254 4.5979 13.3565 4.5979 12.4518V4.70622C4.5979 4.43513 4.74264 4.26028 4.96677 4.12498C5.07912 4.05716 5.19615 4.01069 5.28782 3.98123C5.3327 3.96681 5.36908 3.95724 5.39251 3.9516C5.40417 3.9488 5.41243 3.94701 5.41673 3.94612L5.41984 3.94548ZM5.41764 3.94589L5.4176 3.94589C5.41763 3.94589 5.41766 3.94589 5.41769 3.94588L5.41764 3.94589Z" stroke="#6F7882" strokeLinecap="round" strokeLinejoin="round" />
    </svg>,
  },
  {
    id: "3",
    section: "sensors",
    step: 3,
    total: 4,
    title: "Choose your sensors",
    data: [
      {
        id: 1,
        section: "sensors",
        name: "Wyze Sense Motion Sensor",
        oldPrice: null,
        price: 29.99,
        image: "/imgs/sensor1.png",
      },
      {
        id: 2,
        section: "sensors",
        name: "Wyze Sense Hub",
        oldPrice: null,
        price: 19.99,
        image: "/imgs/sensor2.png",
      },
    ],
    img: <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M15.2195 5.6639C15.2195 6.19723 14.8639 6.55279 14.3306 6.55279H7.21946C6.68612 6.55279 6.33057 6.19723 6.33057 5.6639V1.66391C6.33057 1.13058 6.68612 0.775024 7.21946 0.775024H14.3306C14.8639 0.775024 15.2195 1.13058 15.2195 1.66391V5.6639Z" stroke="#6F7882" strokeWidth="1.55" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9.26367 3.44165V3.88609" stroke="#6F7882" strokeWidth="1.55" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12.375 3.44165V3.88609" stroke="#6F7882" strokeWidth="1.55" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14.9192 10.5973C12.6669 12.8195 8.88311 12.8195 6.63086 10.5973" stroke="#6F7882" strokeWidth="1.55" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17.8019 13.4419C13.928 17.2641 7.62168 17.2641 3.7478 13.4419" stroke="#6F7882" strokeWidth="1.55" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M20.7749 16.8195C15.1893 22.1528 6.36048 22.0639 0.774902 16.7306" stroke="#6F7882" strokeWidth="1.55" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>,
  },
  {
    id: "4",
    step: 4,
    total: 4,
    section: "accessories",
    title: "Add extra protection",
    data: [
      {
        id: 1,
        section: "accessories",
        name: "Wyze MicroSD Card (256GB)",
        price: 29.99,
        oldPrice: null,
        image: "/imgs/memcard.png",
        quantity: 2,
      },
    ],
    img: <svg width="20" height="22" viewBox="0 0 20 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M13.2136 4.22826L9.73534 0.75L6.25708 4.22826" stroke="#6F7882" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4.80739 7.92396C4.80739 8.32755 4.64707 8.71461 4.36168 8.99999C4.0763 9.28537 3.68924 9.4457 3.28565 9.4457H2.27174C1.86815 9.4457 1.48109 9.28537 1.19571 8.99999C0.910326 8.71461 0.75 8.32755 0.75 7.92396C0.75 7.52037 0.910326 7.13331 1.19571 6.84793C1.48109 6.56255 1.86815 6.40222 2.27174 6.40222H3.28565C3.68924 6.40222 4.0763 6.56255 4.36168 6.84793C4.64707 7.13331 4.80739 7.52037 4.80739 7.92396Z" stroke="#6F7882" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11.7639 7.92396C11.7639 8.32755 11.6036 8.71461 11.3182 8.99999C11.0328 9.28537 10.6458 9.4457 10.2422 9.4457H9.22828C8.82469 9.4457 8.43763 9.28537 8.15225 8.99999C7.86687 8.71461 7.70654 8.32755 7.70654 7.92396C7.70654 7.52037 7.86687 7.13331 8.15225 6.84793C8.43763 6.56255 8.82469 6.40222 9.22828 6.40222H10.2422C10.6458 6.40222 11.0328 6.56255 11.3182 6.84793C11.6036 7.13331 11.7639 7.52037 11.7639 7.92396Z" stroke="#6F7882" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18.7205 7.92396C18.7205 8.32755 18.5602 8.71461 18.2748 8.99999C17.9894 9.28537 17.6023 9.4457 17.1987 9.4457H16.1848C15.7812 9.4457 15.3942 9.28537 15.1088 8.99999C14.8234 8.71461 14.6631 8.32755 14.6631 7.92396C14.6631 7.52037 14.8234 7.13331 15.1088 6.84793C15.3942 6.56255 15.7812 6.40222 16.1848 6.40222H17.1987C17.6023 6.40222 17.9894 6.56255 18.2748 6.84793C18.5602 7.13331 18.7205 7.52037 18.7205 7.92396Z" stroke="#6F7882" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4.80739 13.5761C4.80739 13.9797 4.64707 14.3667 4.36168 14.6521C4.0763 14.9375 3.68924 15.0978 3.28565 15.0978H2.27174C1.86815 15.0978 1.48109 14.9375 1.19571 14.6521C0.910326 14.3667 0.75 13.9797 0.75 13.5761C0.75 13.1725 0.910326 12.7854 1.19571 12.5C1.48109 12.2146 1.86815 12.0543 2.27174 12.0543H3.28565C3.68924 12.0543 4.0763 12.2146 4.36168 12.5C4.64707 12.7854 4.80739 13.1725 4.80739 13.5761Z" stroke="#6F7882" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11.7639 13.5761C11.7639 13.9797 11.6036 14.3667 11.3182 14.6521C11.0328 14.9375 10.6458 15.0978 10.2422 15.0978H9.22828C8.82469 15.0978 8.43763 14.9375 8.15225 14.6521C7.86687 14.3667 7.70654 13.9797 7.70654 13.5761C7.70654 13.1725 7.86687 12.7854 8.15225 12.5C8.43763 12.2146 8.82469 12.0543 9.22828 12.0543H10.2422C10.6458 12.0543 11.0328 12.2146 11.3182 12.5C11.6036 12.7854 11.7639 13.1725 11.7639 13.5761Z" stroke="#6F7882" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18.7205 13.5761C18.7205 13.9797 18.5602 14.3667 18.2748 14.6521C17.9894 14.9375 17.6023 15.0978 17.1987 15.0978H16.1848C15.7812 15.0978 15.3942 14.9375 15.1088 14.6521C14.8234 14.3667 14.6631 13.9797 14.6631 13.5761C14.6631 13.1725 14.8234 12.7854 15.1088 12.5C15.3942 12.2146 15.7812 12.0543 16.1848 12.0543H17.1987C17.6023 12.0543 17.9894 12.2146 18.2748 12.5C18.5602 12.7854 18.7205 13.1725 18.7205 13.5761Z" stroke="#6F7882" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4.80739 19.2283C4.80739 19.6319 4.64707 20.0189 4.36168 20.3043C4.0763 20.5897 3.68924 20.75 3.28565 20.75H2.27174C1.86815 20.75 1.48109 20.5897 1.19571 20.3043C0.910326 20.0189 0.75 19.6319 0.75 19.2283C0.75 18.8247 0.910326 18.4376 1.19571 18.1523C1.48109 17.8669 1.86815 17.7065 2.27174 17.7065H3.28565C3.68924 17.7065 4.0763 17.8669 4.36168 18.1523C4.64707 18.4376 4.80739 18.8247 4.80739 19.2283Z" stroke="#6F7882" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11.7639 19.2283C11.7639 19.6319 11.6036 20.0189 11.3182 20.3043C11.0328 20.5897 10.6458 20.75 10.2422 20.75H9.22828C8.82469 20.75 8.43763 20.5897 8.15225 20.3043C7.86687 20.0189 7.70654 19.6319 7.70654 19.2283C7.70654 18.8247 7.86687 18.4376 8.15225 18.1523C8.43763 17.8669 8.82469 17.7065 9.22828 17.7065H10.2422C10.6458 17.7065 11.0328 17.8669 11.3182 18.1523C11.6036 18.4376 11.7639 18.8247 11.7639 19.2283Z" stroke="#6F7882" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18.7205 19.2283C18.7205 19.6319 18.5602 20.0189 18.2748 20.3043C17.9894 20.5897 17.6023 20.75 17.1987 20.75H16.1848C15.7812 20.75 15.3942 20.5897 15.1088 20.3043C14.8234 20.0189 14.6631 19.6319 14.6631 19.2283C14.6631 18.8247 14.8234 18.4376 15.1088 18.1523C15.3942 17.8669 15.7812 17.7065 16.1848 17.7065H17.1987C17.6023 17.7065 17.9894 17.8669 18.2748 18.1523C18.5602 18.4376 18.7205 18.8247 18.7205 19.2283Z" stroke="#6F7882" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    ,
  },
];
export const ReviewSection =
{
  header: "Review",
  title: "Your security system",
  description: "Review your personalized protection system designed to keep what matters most safe.",
  shipping: "Free Shipping",
  oldPrice: "$4.99",
  price: "FREE",
  shippingimg: "/imgs/shipping.png",
  badge: "/imgs/Badge1.png",
}

