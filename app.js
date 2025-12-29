/**************** CLOCK ****************/
function tick() {
  const d = new Date();
  const t = d.toLocaleTimeString("tr-TR", { hour12: false });
  document.getElementById("clock").textContent = t;
}
setInterval(tick, 1000);
tick();

/**************** CONFIG ****************/
const THINGSPEAK_CHANNEL_ID = "3204269";
const THINGSPEAK_READ_KEY  = "U5DIZRK5VUTU4JHD";
const BLYNK_TOKEN = "69NMPaTI1JCr-fBUC3IS3ayVQi3g7M3w";

const DELAY_LIMIT = 3; // dk

/**************** GLOBAL ****************/
let tempChart = null;
let drugChart = null;

/**************** FETCH THINGSPEAK ****************/
async function fetchThingSpeak() {
  try {
    const url =
      `https://api.thingspeak.com/channels/${THINGSPEAK_CHANNEL_ID}/feeds.json` +
      `?api_key=${THINGSPEAK_READ_KEY}&results=7`;

    const res = await fetch(url);
    const data = await res.json();
    const feeds = data.feeds;
    if (!feeds || feeds.length === 0) return;

    const temps  = feeds.map(f => Number(f.field1) || 0);
    const drugs  = feeds.map(f => Number(f.field2) || 0);
    const delays = feeds.map(f => Number(f.field3) || 0);

    const last = feeds[feeds.length - 1];

    const temp  = Number(last.field1) || 0;
    const delay = Number(last.field3) || 0;

    /******** SON KAYIT SAATİ ********/
    const lastTime = new Date(last.created_at);
    const lastClock = lastTime.toLocaleTimeString("tr-TR", {
      hour: "2-digit",
      minute: "2-digit"
    });
    document.getElementById("lastDrugTime").innerText = lastClock;

    /******** İLAÇ DURUMU (SADECE GECİKMEYE GÖRE) ********/
    let drugText = "Alındı";
    let pillClass = "pill ok";
    let valueClass = "kpi-value ok";

    if (delay > DELAY_LIMIT) {
      drugText = "Alınmadı";
      pillClass = "pill danger";
      valueClass = "kpi-value danger";
    }

    document.getElementById("drugStatus").innerText = drugText;
    document.getElementById("drugStatus").className = valueClass;

    const drugPill = document.getElementById("drugPill");
    drugPill.innerText = drugText.toUpperCase();
    drugPill.className = pillClass;

    /******** KPI ********/
    document.getElementById("tempValue").innerText =
      `${temp.toFixed(1)} °C`;
    document.getElementById("delayValue").innerText =
      `${delay} dk`;

    /******** STATUS BAR ********/
    const statusLine = document.getElementById("statusLine");
    statusLine.className =
      delay > DELAY_LIMIT ? "statusline warn" : "statusline ok";

    statusLine.innerHTML =
      `📡 <b>Canlı</b> · İlaç: <b>${drugText}</b> · ` +
      `Gecikme: <b>${delay} dk</b> · ` +
      `Sıcaklık: <b>${temp.toFixed(1)} °C</b>`;

    /******** WEEK VIEW ********/
    const days = ["Pzt","Sal","Çar","Per","Cum","Cmt","Paz"];
    const weekRow = document.getElementById("weekRow");
    weekRow.innerHTML = "";

    drugs.forEach((d, i) => {
      const div = document.createElement("div");
      div.className = "day " + (d === 1 ? "taken" : "missed");
      div.innerText = days[i];
      weekRow.appendChild(div);
    });

    updateCharts(temps, drugs);

  } catch (err) {
    console.error("ThingSpeak hata:", err);
  }
}

/**************** FETCH BLYNK AI RISK ****************/
async function fetchBlynkRisk() {
  try {
    const url =
      `https://blynk.cloud/external/api/get?token=${BLYNK_TOKEN}&V4`;

    const res = await fetch(url);
    const risk = res.ok ? await res.text() : "0";

    const pill = document.getElementById("aiRiskPill");
    const text = document.getElementById("aiRiskText");

    if (risk.trim() === "1") {
      pill.className = "pill danger";
      pill.innerText = "AI RİSK";
      text.className = "alarm-big danger";
      text.innerText = "YÜKSEK RİSK";
    } else {
      pill.className = "pill ok";
      pill.innerText = "AI NORMAL";
      text.className = "alarm-big ok";
      text.innerText = "NORMAL";
    }
  } catch (err) {
    console.error("Blynk hata:", err);
  }
}

/**************** CHARTS ****************/
function updateCharts(tempData, drugData) {
  const labels = ["Pzt","Sal","Çar","Per","Cum","Cmt","Paz"];

  if (!tempChart) {
    tempChart = new Chart(document.getElementById("tempChart"), {
      type: "line",
      data: {
        labels,
        datasets: [{
          data: tempData,
          fill: true,
          tension: 0.35
        }]
      },
      options: { plugins: { legend: { display: false } } }
    });
  } else {
    tempChart.data.datasets[0].data = tempData;
    tempChart.update();
  }

  if (!drugChart) {
    drugChart = new Chart(document.getElementById("drugChart"), {
      type: "bar",
      data: {
        labels,
        datasets: [{ data: drugData }]
      },
      options: {
        plugins: { legend: { display: false } },
        scales: {
          y: { min: 0, max: 1, ticks: { stepSize: 1 } }
        }
      }
    });
  } else {
    drugChart.data.datasets[0].data = drugData;
    drugChart.update();
  }
}

/**************** LOOP ****************/
setInterval(() => {
  fetchThingSpeak();
  fetchBlynkRisk();
}, 10000);

fetchThingSpeak();
fetchBlynkRisk();