const http = require("http");
const { Server } = require("socket.io");

const PORT = process.env.PORT || 3001;
const HOST = process.env.HOST || "127.0.0.1";

const server = http.createServer();
const io = new Server(server, {
  cors: {
    origin: [
      "http://localhost:3000",
      "http://127.0.0.1:3000",
      "https://mosaique.link",
      "https://www.mosaique.link",
      "https://websocket.mosaique.link",
      "https://nuxt-profile.mosaique.link",
      "https://profile.mosaique.link"
    ],
     methods: ["GET", "POST"],
     credentials: true
  },
  // transports: ["websocket", "polling"],
  // path: "/socket.io"
});

io.on("connection", (socket) => {
  console.log("🔌 New client connected", socket.id);

  // ------------------- JOIN REQUEST -------------------
  socket.on("join-request", (data) => {

    // Forward join request to all *other* clients (host)
    socket.broadcast.emit("join-request", { userId: data.userId });
    io.emit("join-request", data)
  });

  // ------------------- HOST ACCEPT / REJECT -------------------
  socket.on("join-accepted", (data) => {

    // Notify the specific guest
    io.emit("join-accepted", { to: data.to });
  });


// ------------------- TRANSCRIPTION -------------------
socket.on("send-text-host", (data) => {
  // Forward text ONLY to host(s), not back to sender
  socket.broadcast.emit("send-text-host", {
    text_data: data.text_data,
    from: socket.id
  });
});



// ------------------- START TRANSCRIPTION (HOST → TALENT) -------------------
  socket.on("start-english-transcription", () => { 
    console.log("English transcription triggered by:"); 
    io.emit("start-english-transcription"); 
  });


  socket.on("start-japanese-transcription", () => {
    console.log("Japanese transcription triggered by:"); 
    io.emit("start-japanese-transcription");
  }); 

  
socket.on("stop-transcription", () => {
  io.emit("stop-transcription");
});



  socket.on("join-rejected", (data) => {

    // Notify the specific guest
    io.emit("join-response", { accepted: false, to: data.to });
  });

  // ------------------- WEBRTC SIGNALING -------------------
  socket.on("offer", (data) => {
    socket.broadcast.emit("offer", data);
  });

  socket.on("answer", (data) => {
    socket.broadcast.emit("answer", data);
  });

  socket.on("ice-candidate", (data) => {
    socket.broadcast.emit("ice-candidate", data);
  });

  socket.on("disconnect", () => {
  });
});

server.listen(PORT, () => {
  console.log(`✅ Signaling server listening on port ${PORT}`);
});
