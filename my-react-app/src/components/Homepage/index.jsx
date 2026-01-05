import React, { useEffect, useState, useRef } from 'react';
import InfiniteScroll from '../../shared/utilities_components/InfiniteScroll';
import { getPaginationData } from '../../shared/api_calls/apicalls';
import { PHOTO_URL } from '../../shared/api_urls/getCalls';
import SearchBox from '../../shared/utilities_components/SearchBox';
import Header from '../Header';
import Footer from '../Footer';

export default function Dashboard() {
  const [items, setItems] = useState([]);
  const nextIndex = useRef(0);
  const [reachedEnd, setReachedEnd] = useState(false);
  const [loading, setLoading] = useState(true);

  const addItems = (start, count) => {
    if (!reachedEnd && items.length <= 15) {
      setLoading(true);
      console.log(reachedEnd);
      getPaginationData(PHOTO_URL, start, count)
        .then((res) => {
          console.log(res);
          if (res?.length == 0) {
            setReachedEnd(true);
          } else {
            setItems((i) => [...i, ...res]);
            nextIndex.current = start + 1;
          }
          setLoading(false);
        })
        .catch((err) => {
          alert('some error');
          setReachedEnd(true);
          setLoading(false);
          //==========
        });
    }
  };

  useEffect(() => {
    addItems(50, 3);
    return () => {
      setItems([]);
    };
  }, []);

  const handleFetchMore = (param) => {
    console.log('ChannelSplitterNode', param);
    addItems(nextIndex.current, 3);
  };

  return (
    <div
      style={{
        width: '70vw',
      }}
    >
      <InfiniteScroll fetchMore={handleFetchMore} loading={loading}>
        <Header />
        {items.map((each) => {
          return (
            <div
              key={each?.id}
              style={{
                height: '90vh',
                width: '100%',
                backgroundImage: `url(${each?.download_url})`,
                backgroundSize: 'cover',
                backgroundRepeat: 'no-repeat',
                display: 'flex',
                justifyContent: 'flex-start',
                alignItems: 'flex-end',
                padding: '5em',
              }}
            >
              <div
                style={{
                  fontSize: '30px',
                  fontWeight: 600,
                  color: '#1999afff',
                }}
              >
                {each?.author}
              </div>
            </div>
          );
        })}
        {!(!reachedEnd && items.length <= 15) && <Footer />}
      </InfiniteScroll>
    </div>
  );
}
