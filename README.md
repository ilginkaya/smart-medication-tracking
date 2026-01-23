# 💊 Smart Medication Tracking System

The Smart Medication Tracking System is an IoT-based healthcare project designed to monitor medication intake behavior and environmental conditions.  
The system integrates embedded hardware, cloud platforms, and a web-based dashboard to support medication adherence monitoring.

This version of the project operates **locally** and utilizes **ThingSpeak** and **Blynk** as cloud services.  
Advanced backend architecture and Arduino IoT Cloud integration are planned as future extensions.

---

## 🚀 Project Objective

The main objective of this project is to support **medication adherence monitoring** by automatically tracking:

- Whether a medication box is opened (medication intake)
- Ambient temperature conditions
- Medication delay duration
- Risk status based on predefined rules
- Real-time notifications and visualization

The system is designed with a **progressive architecture**, starting from a local and cloud-assisted setup and evolving toward a fully cloud-native solution.

---

## 🧠 System Architecture (Current Version)

### 🔧 Hardware Layer
- ESP8266 (NodeMCU)
- DHT11 temperature sensor
- Reed switch (medication box open/close detection)
- Buzzer (local alert mechanism)

### ☁️ Data & Cloud Layer
- **ThingSpeak**
  - Logs temperature data
  - Logs medication intake status (binary)
  - Logs delay duration (minutes)
- **Blynk**
  - Real-time monitoring dashboard
  - Push notifications for delayed medication intake
  - Displays key sensor values

### 🖥️ Frontend Layer
- Local web-based dashboard
- Implemented using:
  - HTML
  - CSS
  - JavaScript

> ⚠️ Note  
> In this version, the project **does NOT use a backend server**.  
> All data is fetched directly from ThingSpeak APIs, and real-time alerts are handled via Blynk.

---

## 📊 Dashboard Features

- Live medication status (Taken / Not Taken)
- Delay time visualization
- Ambient temperature display
- Weekly medication intake overview
- **Rule-based AI Risk Indicator**

The dashboard runs **locally in the browser** and retrieves historical data from ThingSpeak.

---

## 🤖 AI Risk Logic (Rule-Based)

The project includes a simple, interpretable **rule-based AI risk assessment** mechanism:

- If medication is **not taken within 3 minutes**, the system classifies the situation as **RISK**
- Otherwise, the status is classified as **SAFE**

This logic is used to:
- Trigger visual risk indicators on the dashboard
- Activate buzzer alerts
- Send push notifications via Blynk

> This approach provides explainable and transparent risk evaluation suitable for healthcare monitoring systems.

---

## 🔄 Data Flow (Current Version)

1. ESP8266 reads sensor data
2. Data is sent to **ThingSpeak** via HTTP
3. Web dashboard fetches data from ThingSpeak API
4. **Blynk** provides real-time monitoring and notifications
5. Risk status is evaluated using rule-based logic

> Note: ThingSpeak introduces platform-level delays (≈20–30 seconds), which motivates future backend-based solutions.

---

## 🧪 Technologies Used

- **Embedded Systems:** ESP8266 (Arduino)
- **Sensors:** DHT11, Reed Switch
- **IoT Platforms:** ThingSpeak, Blynk
- **Frontend:** HTML, CSS, JavaScript
- **Programming Languages:** C++ (Arduino), JavaScript
- **Version Control:** Git & GitHub

---

## 🛠️ How to Run the Project

### Hardware Setup
1. Upload the Arduino sketch to ESP8266
2. Configure Wi-Fi credentials in the code
3. Connect:
   - DHT11 temperature sensor
   - Reed switch
   - Buzzer

### Web Dashboard
1. Open `index.html` locally in a web browser
2. Ensure internet access for ThingSpeak API communication

No backend or server setup is required for this version.

---

## 📌 Project Status

- ✅ Hardware integration completed
- ✅ ThingSpeak data logging implemented
- ✅ Blynk monitoring and notifications implemented
- ✅ Local web dashboard operational
- 🔄 Arduino IoT Cloud migration (planned)
- 🔄 Backend-based real-time architecture (planned)
- 🔄 Advanced AI-based risk analysis (planned)

---

## 🔮 Planned Extensions

- Migration to Arduino IoT Cloud
- Backend server for low-latency, real-time data access
- Machine learning-based medication adherence prediction
- Mobile-first notification system
- Multi-patient and scalable architecture

---

## 👩‍🔬 Author

**Ilgın Kaya**  
Biomedical Engineering Student  

Research Interests:
- Medical IoT systems  
- AI in healthcare  
- Embedded systems  
- Cloud-based health monitoring architectures  

---

## 📜 License

This project is developed for academic and research purposes.
