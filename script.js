function showUserForm(){
    document.getElementById('welcome').style.display='none';
    document.getElementById('userInfo').style.display='flex';
}

let mapInstance = null;
let busMarker = null;

const busLocations = {
    "aitkdidf":[30.9355,-6.9075],
    "fpo":[30.9248,-6.8922],
    "est":[30.9400,-6.9100],
    "tamasint":[30.9285,-6.9094],
    "tabount":[30.9248,-6.8922]
};

const busIcon = L.icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/61/61231.png',
    iconSize: [40,40],
    iconAnchor: [20,40],
    popupAnchor: [0,-35]
});

function initMap(lat,lng){
    const mapDiv = document.getElementById('map');
    mapDiv.style.opacity=0;

    if(!mapInstance){
        mapInstance = L.map('map').setView([lat,lng], 14);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(mapInstance);
        busMarker = L.marker([lat,lng], {icon: busIcon}).addTo(mapInstance);
    } else {
        mapInstance.setView([lat,lng], 14);
        busMarker.setLatLng([lat,lng]);
    }

    setTimeout(()=>{ mapDiv.style.opacity=1; }, 50);
}

function selectBox(element, key){
    element.classList.add('active');
    setTimeout(()=> element.classList.remove('active'), 300);

    document.querySelectorAll('.box').forEach(b=>b.style.background="white");
    element.style.background="#a8e6a1";

    initMap(busLocations[key][0], busLocations[key][1]);
}

function animateBoxes(){
    document.querySelectorAll('.box').forEach((box, i)=>{
        setTimeout(()=> box.classList.add('show'), i * 200);
    });
}

function animateButtons(){
    document.querySelectorAll('.floating-buttons a').forEach((btn,i)=>{
        setTimeout(()=> btn.style.opacity=1, i*150);
    });
}

function showMessage(){
    const msg = document.getElementById('messageOverlay');
    msg.style.display='flex';
    setTimeout(()=> msg.style.display='none', 1500);
}

function startApp(){
    const name=document.getElementById('username').value.trim();
    const age=document.getElementById('age').value.trim();
    const gender=document.getElementById('gender').value;
    const football=document.getElementById('playsFootball').value;
    const team=document.getElementById('team').value;

    if(name==="" || age===""){ alert("المرجو إدخال الاسم والعمر!"); return; }

    document.getElementById('userInfo').style.display='none';
    document.getElementById('mainWrapper').style.display='flex';

    animateBoxes();
    animateButtons();

    if(team === "رجاوي"){ showMessage(); }
}