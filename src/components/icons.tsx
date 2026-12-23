const paths = {
  expand: "M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5",
  pin: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  mail: "M3 5h18v14H3zM3 6l9 7 9-7",
  phone: "M5 3h4l1 5-2 2a16 16 0 0 0 6 6l2-2 5 1v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z",
  arrow: "M3 12h18m-7-7 7 7-7 7",
  diagonal: "M5 19 19 5M6 5h13v13",
  down: "m6 9 6 6 6-6",
  up: "M12 21V3m-7 7 7-7 7 7",
  menu: "M3 8h18M3 16h18",
  close: "M5 5l14 14M5 19 19 5",
  plus: "M4 12h16M12 4v16",
  vision: "M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  strategy: "M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5 6-6m-1 1V4l3-2v3h3l-3 3Z",
  values: "M12 21 3.7 12.3A5.6 5.6 0 0 1 12 4.8a5.6 5.6 0 0 1 8.3 7.5Z",
};
export function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
