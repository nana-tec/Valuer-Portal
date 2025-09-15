import React from 'react';

const Table= () => {
  const rows = 2;
  const cols = 6;

  return (
    <div style={{ marginLeft: '220px', marginTop: '80px', padding: '20px' }}>
      <table style={{ borderCollapse: 'collapse', width: '100%', textAlign: 'center', fontSize: '16px', border: '1px solid black' }}>
        <tbody>
          {Array.from({ length: rows }).map((_, rowIndex) => (
            <tr key={rowIndex}>
              {Array.from({ length: cols }).map((_, colIndex) => (
                <td key={colIndex} style={{ height: '50px', padding: '10px', border: '1px solid black' }}></td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Table;
