import React, { useState } from 'react';

function ButtonDropdown(props) {
  const options = [
    'HOME',
    'WORK',
    'CULTURE',
    'SERVICES',
    'PARTNERS',
    'CAREERS',
    'EVENTS',
    'CONTACT',
  ];
  const [open, setOpen] = useState(false);

  const toggleDropdown = () => {
    setOpen((prev) => !prev);
  };

  const handleSelect = (value) => {
    console.log('Selected:', value);
    setOpen(false);
  };

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <button
        type='button'
        onClick={toggleDropdown}
        style={{
          border: 'none',
          background: 'transparent',
          cursor: 'pointer',
        }}
      >
        {open ? (
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
            }}
          >
            &#10006;
          </div>
        ) : (
          <div>{props.children}</div>
        )}
      </button>

      {open && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            right: 0,
            marginTop: 4,
            minWidth: '20vw',
            borderRadius: 4,
            background: 'black',
            boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
            zIndex: 10,
          }}
        >
          {options.map((item) => (
            <div
              key={item}
              style={{
                display: 'flex',
                justifyContent: 'center',
                width: '100%',
                padding: '0.5em',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  textAlign: 'right',
                  paddingRight: '8%',
                  color: 'grey',
                  fontSize: '25px',
                  cursor: 'pointer',
                }}
              >
                {item}
              </div>
              <div style={{ width: '97%', borderTop: '1px solid grey' }}></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ButtonDropdown;
