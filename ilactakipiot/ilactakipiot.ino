/************ BLYNK ************/
#define BLYNK_TEMPLATE_ID "TMPL6edP1rA3r"
#define BLYNK_TEMPLATE_NAME "Akilli Ilac Takip Sistemi"
#define BLYNK_AUTH_TOKEN "69NMPaTI1JCr-fBUC3IS3ayVQi3g7M3w"

/************* KÜTÜPHANELER *************/
#include <ESP8266WiFi.h>
#include <BlynkSimpleEsp8266.h>
#include <DHT.h>

/************* WIFI *************/
char ssid[] = "Ugn";
char pass[] = "zehra123";

/************* THINGSPEAK *************/
WiFiClient client;
const char* thingspeakServer = "api.thingspeak.com";
String thingspeakApiKey = "8012BTJWFZFE104E";

/************* PINLER *************/
#define DHTPIN     D7
#define DHTTYPE    DHT11
#define REED_PIN   D1
#define BUZZER_PIN D6

/************* SABİTLER *************/
#define GECIKME_LIMITI 3   // dakika

/************* NESNELER *************/
DHT dht(DHTPIN, DHTTYPE);
BlynkTimer timer;

/************* DEĞİŞKENLER *************/
unsigned long sonIlacZamani = 0;
bool buzzerCaldi = false;

/************* SICAKLIK OKUMA *************/
void sicaklikOku() {
  float t = dht.readTemperature();

  if (isnan(t)) {
    Serial.println("❌ DHT okunamadı");
    return;
  }

  Blynk.virtualWrite(V0, t);

  Serial.print("🌡️ Sıcaklık: ");
  Serial.print(t);
  Serial.println(" °C");
}

/************* REED SWITCH *************/
void reedKontrol() {
  static bool oncekiDurum = HIGH;
  bool simdikiDurum = digitalRead(REED_PIN);

  // KUTU KAPANDI → İLAÇ ALINDI
  if (oncekiDurum == HIGH && simdikiDurum == LOW) {

    sonIlacZamani = millis();
    buzzerCaldi = false;
    digitalWrite(BUZZER_PIN, LOW);

    Blynk.virtualWrite(V1, 1);   // ilaç alındı
    Blynk.virtualWrite(V2, 0);   // gecikme sıfır

    Serial.println("💊 İlaç Alındı");
    Serial.println("📦 Kutu Kapandı");
    Serial.println("⏱️ Gecikme: 0 dk");
  }

  oncekiDurum = simdikiDurum;
}

/************* GECIKME + BUZZER *************/
void gecikmeHesapla() {
  if (sonIlacZamani == 0) return;

  unsigned long gecikmeDakika =
      (millis() - sonIlacZamani) / 60000;

  Blynk.virtualWrite(V2, gecikmeDakika);

  Serial.print("⏱️ Gecikme: ");
  Serial.print(gecikmeDakika);
  Serial.println(" dk");


if (gecikmeDakika >= GECIKME_LIMITI && !buzzerCaldi) {
  digitalWrite(BUZZER_PIN, HIGH);
  buzzerCaldi = true;

  // 🔔 BLYNK PUSH NOTIFICATION
  Blynk.logEvent("ilac_gecikti", "💊 İlaç 3 dakikadır alınmadı!");

  Serial.println("🚨 GECİKME! BUZZER + PUSH BİLDİRİM");
  }
}

/************* THINGSPEAK GÖNDER *************/
void thingSpeakGonder() {

  if (!client.connect(thingspeakServer, 80)) {
    Serial.println("❌ ThingSpeak BAĞLANAMADI");
    return;
  }

  float sicaklik = dht.readTemperature();
  if (isnan(sicaklik)) sicaklik = 0;

  int ilacAlindi = (sonIlacZamani > 0) ? 1 : 0;

  unsigned long gecikmeDakika = 0;
  if (sonIlacZamani > 0) {
    gecikmeDakika = (millis() - sonIlacZamani) / 60000;
  }

  String url = "/update?api_key=" + thingspeakApiKey +
               "&field1=" + String(sicaklik) +
               "&field2=" + String(ilacAlindi) +
               "&field3=" + String(gecikmeDakika);

  client.print(String("GET ") + url + " HTTP/1.1\r\n" +
               "Host: " + thingspeakServer + "\r\n" +
               "Connection: close\r\n\r\n");

  delay(200);
  client.stop();

  Serial.println("✅ ThingSpeak veri gönderildi");
}

/************* SETUP *************/
void setup() {
  Serial.begin(115200);
  delay(500);

  pinMode(REED_PIN, INPUT_PULLUP);
  pinMode(BUZZER_PIN, OUTPUT);
  digitalWrite(BUZZER_PIN, LOW);

  dht.begin();

  Serial.println("📡 WiFi + Blynk bağlanıyor...");
  Blynk.begin(BLYNK_AUTH_TOKEN, ssid, pass);

  timer.setInterval(2000L, sicaklikOku);        // 2 sn
  timer.setInterval(500L, reedKontrol);         // 0.5 sn
  timer.setInterval(60000L, gecikmeHesapla);    // 1 dk
  timer.setInterval(20000L, thingSpeakGonder); // 20 sn
}

/************* LOOP *************/
void loop() {
  Blynk.run();
  timer.run();
}