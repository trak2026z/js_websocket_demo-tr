import { WebSocketServer } from 'ws';

const server = new WebSocketServer({ 
    port: 8081 
});

const clients = new Set();

server.on('connection', (socket) => {
    clients.add(socket);

    socket.on('message', (message) => {
        clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
                var mess=JSON.parse(message.toString());
                console.log(mess);
                if(mess.Type=="MESSAGE"){
                    if(client==socket)
                        client.send(JSON.stringify({Prefix:"You: ",Type:mess.Type,Value:mess.Value}));
                    else
                        client.send(JSON.stringify({Prefix:"Other: ",Type:mess.Type,Value:mess.Value}));
                }
                else if(mess.Type=="POKE"){
                    if(client!=socket)
                        client.send(JSON.stringify({Type:mess.Type}));     
                }
            }
        });
    });

    socket.on('close', () => {
        clients.delete(socket);
    });
});