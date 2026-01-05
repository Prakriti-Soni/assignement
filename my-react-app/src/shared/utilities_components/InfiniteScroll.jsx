import React, { useEffect, useRef } from 'react';

function InfiniteScroll(props) {
  const loaderRef = useRef(null);
  // Observe the loader div
  useEffect(() => {
    if (!loaderRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (first.isIntersecting) {
          props.fetchMore({ params: null });
        }
      },
      {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 1.0, // fire when fully visible
      }
    );

    observer.observe(loaderRef.current);

    return () => {
      observer.disconnect();
    };
  }, [props.loading]);

  return (
    <div
      style={{
        height: 'inherit',
        overflowY: 'auto',
        overflowX: 'hidden',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
      }}
    >
      {props.children}
      <div ref={loaderRef} style={{ height: '40px' }}>
        {props.loading && <p>Loading...</p>}
      </div>
    </div>
  );
}

export default InfiniteScroll;
