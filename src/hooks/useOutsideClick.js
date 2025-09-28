import { useEffect, useRef } from "react";

 

 export function useOutsideClick(handler, capturingOption = true) {
    const ref = useRef();
     useEffect(function() {
         function handleClick(e) {
      
             if(ref.current && !ref.current.contains(e.target)) //if the clicked element equals the modal div
          handler();
    }
    
    document.addEventListener("click", handleClick, capturingOption); 
    //events bubble up by default, so clicking the button to open the modal triggers the event which is propagated up in the DOM, 
    // and because the button its outside our ref closes it  imediately.
    // We can prevent this by sending true on the 3rd arg (useCapture). This way we only capture the event at the registration element.
    
    
    return() => document.removeEventListener("click", handleClick, capturingOption);
},[handler, capturingOption])

return ref;
}