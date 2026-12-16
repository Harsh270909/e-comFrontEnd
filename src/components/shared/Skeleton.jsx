import React from 'react'

// har number = us bar ka relative width (flex-grow)
const pattern = [
  { bars: [114, 85, 142] },
  { bars: [128, 128, 85] },
  { bars: [28, 285, 28] },
  { bars: [122, 124, 117], indent: true },
  { bars: [113, 85, 135], indent: true },
  { bars: [25, 291, 25], indent: true },
]

// pattern 2 baar repeat => 12 rows
const rows = [...pattern, ...pattern]

const Skeleton = () => {
  return (
    <div
      role='status'
      className='w-full max-w-md mx-auto space-y-2.5 animate-pulse'
    >
      {rows.map((row, i) => (
        <div
          key={i}
          className={`flex items-center gap-2 ${row.indent ? 'ps-2' : ''}`}
        >
          {row.bars.map((w, j) => (
            <div
              key={j}
              style={{ flex: `${w} 1 0%` }}
              className={`h-2 rounded-full ${
                (i + j) % 2 === 0
                  ? 'bg-gray-300 dark:bg-gray-600'
                  : 'bg-gray-400/80 dark:bg-gray-700'
              }`}
            />
          ))}
        </div>
      ))}
      <span className='sr-only'>Loading...</span>
    </div>
  )
}

export default Skeleton;