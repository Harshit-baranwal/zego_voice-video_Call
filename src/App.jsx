import React, { useEffect, useRef } from 'react';
import { ZIM } from "zego-zim-web";
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';

function App() {
//   <h1 className="text-3xl font-bold text-red-500">
//   Tailwind is working!
// </h1>

const zpRef = useRef(null)
const userID = "user" + Math.floor(Math.random() * 1000);
const userName = "react_" + userID;
const appID = 2104658948;
const serverSecret = "f6267e91ec6ec03c2769469b418203a3"; 
const TOKEN = ZegoUIKitPrebuilt.generateKitTokenForTest(appID, 
serverSecret,null, userID, userName);
useEffect(() => {
    const zp = ZegoUIKitPrebuilt.create(TOKEN);
zpRef.current = zp    // <-- correct variable name
    zp.addPlugins({ ZIM });
}, [TOKEN]);

function invite(callType) {
   const targetUser = {
        userID:prompt("enter callees userId"),
        userName: prompt("enter callee's userName")
    };
   zpRef.current.sendCallInvitation({
    callees: [targetUser],
    callType,
    timeout: 60, // Timeout duration (second). 60s by default, range from [1-600s].
   }).then((res) => {
    console.warn(res);
   })
   .catch((err) => {
   console.warn(err);
   });
}



return (
  <div className='w-full h-screen bg-gradient-to-b from-[#1a2229] to-black flex items-center justify-center'>
    <div className='w-[500px] h-[400px] bg-[#0d1014] border-2 border-[#313030] flex flex-col items-center justify-center gap-[20px]'>
      <h2 className='text-[white] text-[20px]'>
        <span className='text-blue-500'>UserName :</span>{userName}
      </h2>
      <h2 className='text-[white] text-[20px]'>
        <span className='text-blue-500'>UserId :</span>{userID}
      </h2>
<button 
  className='w-[200px] h-[50px] rounded-2xl bg-white text-black cursor-pointer text-[20px]' 
  onClick={() => invite(ZegoUIKitPrebuilt.InvitationTypeVoiceCall)}
>
  Voice Call
</button>

<button 
  className='w-[200px] cursor-pointer h-[50px] rounded-2xl bg-white text-black text-[20px]' 
  onClick={() => invite(ZegoUIKitPrebuilt.InvitationTypeVideoCall)}
>
  Video Call
</button>


    </div>
  </div>
) 
}

export default App