let aibtn = document.querySelector("#aiquery");
let aisearch = document.querySelector("#aisearch");
const ai=()=>{
    window.location.href="ai.html";
}

aibtn.addEventListener("click", async () => {
    if(aisearch.value==""){
        document.querySelector("#aianswer").innerHTML=`<p id="xe">"WELCOME TO AI MODE" </p>`;
    }
    console.log(aisearch.value);

    const result = await fetch("http://localhost:3000/api/ai/chat", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            question: aisearch.value
        })

    });

    const data = await result.json();

    if (result.ok) {
        console.log(data.answer);

        document.querySelector("#aianswer").innerText = data.answer;
    }
    else {
        alert(data.message);
    }
    aisearch.value="";

});
