const ws = new WebSocket('ws://localhost:8081');

ws.onopen = () => {
    console.log('Connected to server');
};

ws.onmessage = (event) => {
    const messages = document.getElementById('messages');
    const newMessage = document.createElement('div');
    var data = JSON.parse(event.data);
    console.log(data);
    if(data.Type=="MESSAGE"){
        newMessage.textContent = data.Prefix+data.Value;
        messages.appendChild(newMessage);
    }
    else if(data.Type=="POKE")
        enablePoke();
};

ws.onclose = () => {
    console.log('Disconnected from server');
};

document.getElementById('send').addEventListener('click', () => {
    const input = document.getElementById('message');
    data=JSON.stringify({Type:"MESSAGE",Value:input.value});
    ws.send(data);
    input.value = '';
});

document.getElementById('poke_b').addEventListener('click', () => {
    var data=JSON.stringify({Type:"POKE"});
    ws.send(data);
});


function enablePoke(){
    const el = document.getElementById('poke');
    el.style.visibility="visible";
    setTimeout(disablePoke,3000);
}
function disablePoke(){
    const el = document.getElementById('poke');
    el.style.visibility="hidden";
}