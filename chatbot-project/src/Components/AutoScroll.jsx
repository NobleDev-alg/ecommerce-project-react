import { useRef, useEffect } from "react"

//Creating a custom hook, for autoscroll.
export function useAutoscroll(dependencies) {
  const containerRef = useRef(null);
  useEffect(() => {
    const containerElem = containerRef.current;
    if (containerElem) {
      containerElem.scrollTop = containerElem.scrollHeight;
    }
  }, dependencies);
  return containerRef;
}