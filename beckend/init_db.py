import sqlite3

conn = sqlite3.connect("/app/data/portfolio.db")
cursor = conn.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    stack TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'active'
)
""")

cursor.execute("""
CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
)
""")

cursor.execute("SELECT COUNT(*) FROM projects")
if cursor.fetchone()[0] == 0:
    projects = [
        ("dht-monitor.service", "ESP32 + DHT11 sensoridan Wi-Fi orqali Flask serverga real-vaqt harorat/namlik oqimi.", "ESP32, Flask, Python", "active"),
        ("monitoring-stack.service", "Prometheus + Grafana + node_exporter — Docker Compose orqali orkestratsiya qilingan monitoring.", "Prometheus, Grafana, Docker", "active"),
        ("wallpaper-changer.timer", "Har 30 daqiqada GNOME fon rasmini tasodifiy almashtiruvchi systemd timer.", "Python, GNOME, systemd", "active"),
        ("dino-game.oled", "ESP32 + SSD1306 OLED displeyda Dino o'yinining tugma bilan boshqariladigan versiyasi.", "ESP32, I2C, OLED", "progress"),
    ]
    cursor.executemany(
        "INSERT INTO projects (name, description, stack, status) VALUES (?, ?, ?, ?)",
        projects
    )
    print(f"{len(projects)} ta loyiha qo'shildi.")
else:
    print("Baza allaqachon to'ldirilgan, o'tkazib yuborildi.")

conn.commit()
conn.close()
