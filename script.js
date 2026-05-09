let votedUsers = JSON.parse(localStorage.getItem("users")) || [];

let votes = JSON.parse(localStorage.getItem("votes")) || {
  president: {A:0, B:0, C:0},
  vp: {A:0, B:0, C:0}
};

let votingStopped = JSON.parse(localStorage.getItem("stopped")) || false;

let selection = {
  president: null,
  vp: null
};



// ---------------- SELECT CANDIDATE ----------------
function selectVote(position, candidate, btn){

  document.querySelectorAll(".candidate button").forEach(b => {

    if(position === "president" &&
       b.getAttribute("onclick").includes("president")){

      b.classList.remove("selected");
    }

    if(position === "vp" &&
       b.getAttribute("onclick").includes("vp")){

      b.classList.remove("selected");
    }
  });

  btn.classList.add("selected");

  selection[position] = candidate;

  document.getElementById("msg").innerText = "";
}



// ---------------- SUBMIT VOTE ----------------
function submitVote(){

  let name =
    document.getElementById("username").value.trim();

  let reg =
    document.getElementById("regno").value.trim();

  let dept =
    document.getElementById("dept").value;

  let year =
    document.getElementById("year").value;

  let msg =
    document.getElementById("msg");



  if(votingStopped){

    msg.innerText = "❌ Voting is stopped!";

    return;
  }



  if(name === "" || reg === "" ||
     dept === "" || year === ""){

    msg.innerText = "⚠️ Fill all details!";

    return;
  }



  if(!name.includes(".")){

    msg.innerText = "Enter name: ";

    return;
  }



  if(votedUsers.includes(reg)){

    msg.innerText = "❌ Already voted!";

    return;
  }



  if(!selection.president || !selection.vp){

    msg.innerText = "⚠️ Select both positions!";

    return;
  }



  votes.president[selection.president]++;

  votes.vp[selection.vp]++;

  votedUsers.push(reg);



  // SAVE DATA
  localStorage.setItem(
    "votes",
    JSON.stringify(votes)
  );

  localStorage.setItem(
    "users",
    JSON.stringify(votedUsers)
  );



  msg.innerText =
    "✅ Vote submitted successfully!";



  // RESET
  selection = {
    president:null,
    vp:null
  };

  document.querySelectorAll(".selected")
    .forEach(b => b.classList.remove("selected"));
}



// ---------------- ADMIN LOGIN ----------------
function login(){

  let pass =
    document.getElementById("pass").value.trim();

  let msg =
    document.getElementById("adminMsg");



  if(pass === "admin123"){

    document.getElementById("adminArea")
      .style.display = "block";

    msg.innerText =
      "✅ Login successful";
  }

  else{

    msg.innerText =
      "❌ Wrong password";
  }
}



// ---------------- START VOTING ----------------
function startVoting(){

  votingStopped = false;

  localStorage.setItem("stopped", false);



  // RESET USERS
  votedUsers = [];



  // RESET VOTES
  votes = {
    president: {A:0, B:0, C:0},
    vp: {A:0, B:0, C:0}
  };



  localStorage.setItem(
    "users",
    JSON.stringify(votedUsers)
  );

  localStorage.setItem(
    "votes",
    JSON.stringify(votes)
  );



  alert("▶️ Voting Started Fresh!");
}



// ---------------- STOP VOTING ----------------
function stopVoting(){

  votingStopped = true;

  localStorage.setItem("stopped", true);

  alert("🛑 Voting stopped!");
}



// ---------------- LOGOUT ----------------
function logout(){

  document.getElementById("adminArea")
    .style.display = "none";

  document.getElementById("pass").value = "";

  document.getElementById("adminMsg").innerText =
    "🚪 Logged out successfully";
}



// ---------------- SHOW RESULT ----------------
function showResult(){

  let p = votes.president;

  let vp = votes.vp;



  // ---- WINNERS ----
  let pWinner = "KARTHIKEYAN";

  if(p.B > p.A && p.B >= p.C)
    pWinner = "GOWRI";

  if(p.C > p.A && p.C >= p.B)
    pWinner = "SURESH";



  let vpWinner = "SIVA";

  if(vp.B > vp.A && vp.B >= vp.C)
    vpWinner = "GOPINATH";

  if(vp.C > vp.A && vp.C >= vp.B)
    vpWinner = "MITHUN";



  // ---- SHOW RESULT ----
  document.getElementById("result").innerText =

    "📊 RESULTS\n\n" +

    "President:\n" +

    "KARTHIKEYAN: " + p.A +

    "\nGOWRI: " + p.B +

    "\nSURESH: " + p.C +

    "\n\nVice President:\n" +

    "SIVA: " + vp.A +

    "\nGOPINATH: " + vp.B +

    "\nMITHUN: " + vp.C;



  // ---- POPUP ----
  let popup = window.open(
    "",
    "_blank",
    "width=" + screen.width +
    ",height=" + screen.height
  );



  popup.document.write(`

  <html>

  <head>

  <title>Election Winners</title>

  <style>

    body{
      text-align:center;
      font-family:Arial;
      background:linear-gradient(#ffecd2,#fcb69f);
      overflow:hidden;
    }

    h1{
      color:darkgreen;
    }

    img{
      width:130px;
      height:130px;
      border-radius:50%;
      margin:10px;
      border:3px solid white;
    }

    button{
      padding:10px;
      background:green;
      color:white;
      border:none;
      border-radius:8px;
      cursor:pointer;
    }

    .confetti{
      position:absolute;
      width:8px;
      height:8px;
      top:-10px;
      animation:fall linear infinite;
    }

    @keyframes fall{
      0%{
        transform:translateY(0) rotate(0deg);
      }

      100%{
        transform:translateY(800px) rotate(360deg);
      }
    }

  </style>

  </head>

  <body>

    <h1>🎉 ELECTION RESULTS 🎉</h1>

    <h2>🏆 President Winner</h2>

    <img src="images/${pWinner.toLowerCase()}.jpg">

    <h3>${pWinner}</h3>



    <h2>🏆 Vice President Winner</h2>

    <img src="images/${vpWinner.toLowerCase()}.jpg">

    <h3>${vpWinner}</h3>



    <audio id="winSound">

      <source src="images/win.mp3"
              type="audio/mpeg">

    </audio>



    <button onclick=
    "document.getElementById('winSound').play()">

      🔊 Play Celebration Sound

    </button>



    <script>

      document.body.addEventListener(
        'click',
        function(){

          document.getElementById(
            'winSound'
          ).play();
        }
      );



      for(let i=0;i<100;i++){

        let c =
          document.createElement("div");

        c.className = "confetti";

        c.style.left =
          Math.random()*100 + "%";

        c.style.background =
          "hsl(" +
          Math.random()*360 +
          ",100%,50%)";

        c.style.animationDuration =
          (Math.random()*3+2) + "s";

        c.style.opacity =
          Math.random();

        document.body.appendChild(c);
      }

    </script>

  </body>

  </html>

  `);

  popup.document.close();
}