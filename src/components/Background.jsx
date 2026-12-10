const dotPattern = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none"><circle cx="1" cy="1" r="1" fill="#e6fff3" fill-opacity="0.8"/></svg>`
);

const Background = () => {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 bg-secondary" aria-hidden="true">
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,${dotPattern}")`,
          backgroundSize: '28px 28px',
        }}
      />
    </div>
  );
};

export default Background;
