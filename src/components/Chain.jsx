import { useState } from 'react'
// <img> that walks a list of sources, ending on the code-drawn stand-in.
export default function Chain({ sources, ...props }) {
  const [i, setI] = useState(0)
  return <img src={sources[i]} onError={() => i + 1 < sources.length && setI(i + 1)} {...props} />
}
