import React from 'react';
import SearchBox from '../../shared/utilities_components/SearchBox';
import ButtonDropdown from '../../shared/utilities_components/ButtonDropdown';

export default function Header() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      <SearchBox />
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          padding: '0.5em 2em',
        }}
      >
        <div style={{ fontSize: '20px', fontWeight: 900 }}>DEPT.</div>
        {/* <button style={{ border: 'none', background: 'transparent' }}>
          
        </button> */}
        <ButtonDropdown>MENU</ButtonDropdown>
      </div>
    </div>
  );
}
