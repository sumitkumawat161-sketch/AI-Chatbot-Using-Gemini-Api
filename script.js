let prompt = document.querySelector("#prompt")
let submitbtn = document.querySelector("#submit")
let chatcontainer = document.querySelector(".chat-container")
let imagebtn = document.querySelector("#image")
let image = document.querySelector("#image img")
let imageinput = document.querySelector("#image input")

let user = {
    message:null,
    file:{
        mime_type:null,
        data:null
    }
}

const API_KEY = "AIzaSyBu_j8Jh2vAAlECeQWxV6J4djC0XlS3Rog";

async function generateResponse(aichatbox) {
    let text = aichatbox.querySelector(".ai-chat-area")
    try{
  const response = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": API_KEY
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: user.message
              },(user.file.data ? [{"inline_data":user.file}]:[])
            ]
          }
        ]
      })
    }
  );
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }
  const data = await response.json();
   if (!data.candidates) {
      throw new Error("No AI response");
    }
  let apiresponce = data.candidates[0].content.parts[0].text.replace(/\*\*(.*?)\*\*/g,"$1").trim()
  text.innerHTML = apiresponce;
    }
  catch(error){
    console.log(error)
  }
  finally{
    chatcontainer.scrollTo({top:chatcontainer.scrollHeight,behavior:"smooth"})
    image.src = `img.svg`
    image.classList.remove("choose")
    user.file = { mime_type: null, data: null };
  }
}

function createchatbox(html,classes){
    let div = document.createElement("div");
    div.innerHTML = html;
    div.classList.add(classes);
    return div;
}


function handlechatresponse(usermessage){
    user.message = usermessage;
    let html = `<img src="https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg?semt=ais_hybrid&w=740&q=80" alt="" id="userimage" width="50">
            <div class="user-chat-area">
            ${user.message}
            ${user.file.data ? `<img src="data:${user.file.mime_type};base64,${user.file.data}" class="chooseimg" />` : ""}
            </div>`
            prompt.value = "";
        let userchatbox = createchatbox(html,"user-chat-box")
        chatcontainer.appendChild(userchatbox);
        chatcontainer.scrollTo({top:chatcontainer.scrollHeight,behavior:"smooth"});

    setTimeout(()=>{
        let html = `<img src="https://www.shutterstock.com/image-vector/happy-robot-3d-ai-character-600nw-2464455965.jpg" alt="" id="aiimage" width="60">
            <div class="ai-chat-area">
            <img src="download.png" alt="" class="load" width="50px">
            </div>`
            let aichatbox = createchatbox(html,"ai-chat-box");
            chatcontainer.appendChild(aichatbox);
            generateResponse(aichatbox);
    },600)
}
prompt.addEventListener("keydown",(e)=>{
    if(e.key=="Enter"){
        handlechatresponse(prompt.value);
    }
})
submitbtn.addEventListener("click",()=>{
    handlechatresponse(prompt.value);
})
imageinput.addEventListener("change",()=>{
    const file = imageinput.files[0];
    if(!file) return;
    let reader = new FileReader();//object for file read some functions are there
    reader.onload=(e)=>{
        let base64string = e.target.result.split(",")[1];
        user.file={
            mime_type:file.type,
            data: base64string
        }
        image.src = `data:${user.file.mime_type};base64,${user.file.data}`
        image.classList.add("choose")
    }
    reader.readAsDataURL(file);
})

imagebtn.addEventListener("click",()=>{
    imagebtn.querySelector("input").click()
})