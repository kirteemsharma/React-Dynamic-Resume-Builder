import React from 'react';

export default function AboutMeItem({ value, onChange }) {
  return (
    <div className='border rounded p-3 bg-white'>

      <label className='block font-semibold mb-2'>
        About Me
      </label>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder='Write something about yourself...'
        className='w-full border rounded p-2 min-h-[120px] focus:ring-2 focus:ring-black'
      />
    </div>  
  );
}
