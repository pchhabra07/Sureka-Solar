// Play the pre-rendered camera move with the browser's video decoder.
export function videoPlayer(video, {onTime, onPlaying, onReady, onError}) {
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  let intended=!motion.matches,visible=false,disposed=false,fastUntil=null
  let reverseFrame=0
  function cancelTravel(){
    cancelAnimationFrame(reverseFrame)
    reverseFrame=0
    fastUntil=null
    video.playbackRate=1
  }
  function sync(){
    if(disposed)return
    if(intended && visible && !document.hidden){
      video.play().catch(e=>{if(e.name==='NotAllowedError'){intended=false;onPlaying(false)}})
    }else video.pause()
  }
  const observe=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()})
  observe.observe(video)
  const ready=()=>{onReady();sync()}
  const tick=()=>{
    if(fastUntil!==null && video.currentTime>=fastUntil)cancelTravel()
    onTime(video.currentTime)
  }
  const play=()=>onPlaying(true),pause=()=>onPlaying(false)
  const end=()=>{intended=false;cancelTravel();onTime(video.duration);onPlaying(false)}
  const reduce=()=>{if(motion.matches){intended=false;cancelTravel();sync()}}
  const listeners={loadeddata:ready,timeupdate:tick,seeked:tick,play,pause,ended:end,error:onError}
  for(const [name,handler] of Object.entries(listeners))video.addEventListener(name,handler)
  document.addEventListener('visibilitychange',sync)
  motion.addEventListener('change',reduce)
  video.src='/house/solar-walkthrough.webm'
  return {
    toggle(){
      cancelTravel()
      intended=video.paused || video.ended
      if(video.ended)video.currentTime=0
      sync()
    },
    seek(value,fly){
      cancelTravel()
      const from=video.currentTime
      intended=fly&&!motion.matches
      if(!intended || Math.abs(value-from)<.3){video.currentTime=value;onTime(value);sync();return}
      if(value>from){
        fastUntil=value;video.playbackRate=Math.min(4,Math.max(1,(value-from)/2.8));sync();return
      }
      video.pause()
      // Walk back along the same path, waiting for the decoder between seeks.
      const start=performance.now(),ms=Math.min(2400,(from-value)*250)
      function rewind(now){
        if(disposed)return
        const f=Math.min(1,(now-start)/ms)
        if(!video.seeking || f===1)video.currentTime=from+(value-from)*f*f*(3-2*f)
        if(f<1)reverseFrame=requestAnimationFrame(rewind)
        else{reverseFrame=0;sync()}
      }
      reverseFrame=requestAnimationFrame(rewind)
    },
    dispose(){
      disposed=true;cancelTravel();observe.disconnect()
      document.removeEventListener('visibilitychange',sync);motion.removeEventListener('change',reduce)
      for(const [name,handler] of Object.entries(listeners))video.removeEventListener(name,handler)
      video.pause();video.removeAttribute('src');video.load()
    }
  }
}
