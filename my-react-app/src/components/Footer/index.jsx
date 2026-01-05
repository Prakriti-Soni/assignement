import React from 'react';

export default function Footer() {
  const social = [
    { id: 'work', name: 'WORK', icon: 'fa fa-facebook-official' },
    { id: 'workservices', name: 'SERVICES', iocn: '' },
    { id: 'stories', name: 'STORIES', iocn: '' },
    { id: 'about', name: 'ABOUT', icon: '' },
    { id: 'careers', name: 'CAREERS', icon: '' },
    { id: 'contact', name: 'CONTACT', icon: '' },
  ];
  return (
    <div
      style={{
        width: '100%',
        hwight: '90vh',
        display: 'flex',
        flexDirection: 'column',
        background: 'black',
      }}
    >
      {social.map((item) => (
        <div
          key={item?.id}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            padding: '2em',
            fontSize: '20px',
            color: 'white',
          }}
        >
          <div>{item?.name}</div>
          <div style={{ color: 'white' }}>
            <i class='fa fa-facebook-official'></i>
          </div>
        </div>
      ))}
      <hr style={{ width: '90%' }}></hr>
      <div
        style={{
          color: 'white',
          margin: '2em 5%',
          marginRight: 'auto',
          textAlign: 'left',
        }}
      >
        <div>Chamber of commerce: 63464101</div>
        <div>VAT: NL 8552.47.502.B01</div>
        <div>Terms and conditions</div>

        <div></div>
        <div>&copy; 2022 Dept Agency</div>
      </div>
    </div>
  );
}
