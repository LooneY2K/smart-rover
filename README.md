# Smart Rover — Web Simulator

> **VIT · School of Electronics Engineering (SENSE)**
> Course Code: ECE3001 — Microcontroller and Its Applications

A browser-based digital twin of the **Smart Rover** hardware project, simulating 3D LiDAR spatial mapping, ultrasonic obstacle detection, an ESP8266 data logger, and an 8-directional control interface — all running live in the browser at 60 fps.

**Submitted by:**
- Immanuel Varghuese Koshy (20BEC0315)
- Sabyasachi Mohanty (20BEC0401)
- Anshita Bala (20BEC0613)

**Faculty in-charge:** Prof. S. Sundar

---

## Aim

Develop an intelligent rover that detects obstacles along its path and sends the data back to the user. The user controls the movement of the rover based on the data received and navigates accordingly.

---

## Introduction

Road accidents and hazardous environments pose serious risks to human life. This project demonstrates how a rover equipped with spatial sensing technology can operate in environments where human presence is unsafe or impractical. By incorporating 3D LiDAR into the system, the rover builds a real-time spatial map of its surroundings and relays obstacle data to an operator over Wi-Fi.

The system works in miniature form to demonstrate the use of 3D LiDAR in scenarios such as:
- Autonomous vehicle collision avoidance
- Workspace navigation without becoming an obstacle
- Remote area exploration and surveillance

A system is only practical as long as it has a good grasp of its environment. Spatial awareness — the ability to sense and map surroundings — is what makes this rover useful.

---

## Hardware Components

The physical rover (Fig. 5 in the paper) is built from the following components, all of which are simulated in this web app.

### 1. Arduino
Open-source microcontroller platform that reads sensor inputs and drives outputs (motors, buzzer, LEDs). Acts as the main processing brain.

### 2. ESP8266 (Wi-Fi Microchip)
Low-cost Wi-Fi microchip with built-in TCP/IP networking. Hosts a locally accessible webpage at `192.168.4.1` that streams sensor readings (distance + angle) to the user in real time.

### 3. 3D LiDAR
Light Detection and Ranging — fires eye-safe laser pulses at ~160,000 pulses/second and measures the time of flight to build a 3D spatial map of the surroundings (Fig. 2). Key accuracy parameters:
- **Azimuth rate** — rate of change of the azimuth angle across the horizontal/perpendicular plane
- **Line count** — number of vertical scan layers
- **Sampling frequency** — pulse rate per second
- **Sample average** — averaging across samples for noise reduction

LiDAR components: laser source, photodetector, specialised GPS receiver, and optical lenses.

### 4. Ultrasonic Sensor
Placed at the front of the rover. Emits ultrasonic sound waves (above human audible range) and converts the reflection into an electrical signal to measure distance to a target object. Data is sent to the ESP board on every loop cycle (5-second default interval).

### 5. Motors and Motor Driver (L298N)
The motor driver amplifies the low-current control signal from the microcontroller into a high-current signal that correctly drives the DC motors. Two motors (Channel 1 and Channel 2) propel the chassis.

### 6. Buzzer
Activated by Arduino when an obstacle is detected within the configured detection bubble radius. Alerts the operator even if they miss the visual data on the webpage.

---

## Block Diagram

```
                        ┌──────────────────┐
                        │  ULTRASONIC SENSOR│
                        └────────┬─────────┘
                                 │
               ┌─────────────────▼──────────────────┐
               │              ESP8296               │
               └─────────────────┬──────────────────┘
                                 │
 ┌──────────┐  POWER  ┌──────────▼──────────────────────────────────┐
 │  3D LiDAR├─────────►                                             │  CHANNEL 1 ┌───────┐
 └──────────┘         │                  ESP8266                    ├────────────►  MOTOR│
                      │                   (CAR)          MOTOR DRIVE│            └───────┘
 ┌──────────┐         │                                             │  CHANNEL 2 ┌───────┐
 │  ARDUINO ├─────────►                                             ├────────────►  MOTOR│
 └────┬─────┘         └─────────────────────────────────────────────┘            └───────┘
      │
 ┌────▼─────┐
 │  BUZZER  │
 └──────────┘
```
*(Fig. 1 — Block diagram of the working of the Smart Rover)*

---

## Working Mechanism

1. **Ultrasonic scanning** — The ultrasonic sensor at the front continuously measures the distance to the nearest obstacle. When an object enters the configured detection range, the sensor data is sent to the ESP board.
2. **Data to webpage** — The ESP8266 pushes the distance and angle readings to a locally hosted webpage (ESP8266 Data Logger, Fig. 3) on a **5-second refresh interval**.
3. **Spatial mapping** — The 3D LiDAR rotates and fires laser pulses in all directions, building a 360° point cloud of the surroundings (Fig. 2). This map remains accurate even in low-light conditions or when the rover is out of the operator's line of sight.
4. **Buzzer alert** — If any obstacle is detected within the configurable detection bubble, Arduino triggers the buzzer to alert the operator regardless of whether they are watching the screen.
5. **User control** — The operator uses the control app (Fig. 4) to steer the rover away from obstacles. Controls: forward, backward, left, right, diagonal directions, stop, and a speed slider.

```
START
  └─► ROVER MOVES AHEAD
          └─► OBSTACLE PRESENT?
                ├─ NO  ──► loop back
                └─ YES ──► SENSOR SENDS DATA TO WEBSITE
                                └─► USER CONTROLS ROVER TO AVOID OBSTACLE
                                        └─► STOP
```
*(Fig. 6 — Flowchart of the code)*

---

## Web Simulator Features

This repository is a full browser simulation of the paper's system. Every hardware feature is mirrored in software:

| Paper Component | Simulator |
|---|---|
| 3D LiDAR (360° spatial map) | Live point cloud rendered with Three.js; configurable azimuth lines, vertical layers, and range |
| Ultrasonic sensor (front) | Three.js Raycaster; translucent cyan cone visualisation |
| Detection bubble + buzzer | Wireframe sphere around the rover; Web Audio API beep on obstacle entry |
| ESP8266 Data Logger (Fig. 3) | Right-side panel — Time / Distance (cm) / Angle table, configurable refresh interval (5 s default) |
| Android control app (Fig. 4) | On-screen 8-directional D-pad — ↖ ↑ ↗ ← ◯ → ↙ ↓ ↘ — matching the paper screenshot; IP header `192.168.4.1` |
| LiDAR spatial map (Fig. 2) | 3D point cloud in scene + 2D top-down polar radar overlay |
| Future scope: cost maps / A* | Auto-navigate mode — click a floor target, rover plans a path around obstacles |
| Future scope: environment presets | Room, maze, open terrain, surveillance scenario |
| CSV export | Download the data-logger table as a `.csv` file |

---

## Getting Started

### Prerequisites
- Node.js ≥ 18
- pnpm

### Install

```bash
pnpm install
```

### Run (development)

```bash
pnpm dev
```

Opens at **http://localhost:3000**

### Build for production

```bash
pnpm build
pnpm start
```

### Deploy to Vercel

Push to GitHub and connect the repo on [vercel.com](https://vercel.com) — Next.js is detected automatically, zero config required.

---

## Controls

| Input | Action |
|---|---|
| `W` / `↑` | Forward |
| `S` / `↓` | Backward |
| `A` / `←` | Turn left |
| `D` / `→` | Turn right |
| `W+D`, `W+A`, etc. | Diagonal movement |
| `Space` | Stop |
| On-screen D-pad | Same as keyboard, touch-friendly |
| Speed slider | Adjust rover velocity |
| Click floor (Auto-nav mode) | Set A* navigation target |
| Drag scene | Orbit camera |
| Scroll | Zoom |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| 3D rendering | React Three Fiber v9 + Three.js |
| 3D helpers | @react-three/drei v10 |
| State | Zustand |
| Pathfinding | A* (custom implementation) |
| Styling | Tailwind CSS |
| Audio | Web Audio API (buzzer) |
| Language | TypeScript |

---

## Project Structure

```
smart-rover/
├── app/
│   ├── layout.tsx        # HTML shell + metadata
│   ├── page.tsx          # Main simulator page
│   └── globals.css
├── src/
│   ├── components/
│   │   ├── scene/        # 3D world — Rover, LiDAR, sensors, AutoNav
│   │   ├── controls/     # D-pad + keyboard handler
│   │   └── panels/       # Data logger, LiDAR radar, settings, status bar
│   ├── hooks/            # useBuzzer, useDataLog, useKeyboard
│   ├── lib/              # sensorMath, pathfinding (A*)
│   ├── store/            # Zustand state
│   └── types/            # TypeScript interfaces
└── public/
    └── rover-icon.svg
```

---

## Advantages

*(From the original paper)*

- Operates in environments unsafe for humans (military obstacle detection, hazardous zones)
- Easy-to-understand UI — anyone can read the sensor data and control the rover
- Buzzer provides a precautionary fallback alert independent of the visual display
- Works over its own Wi-Fi — functional in remote areas without infrastructure
- Extensible with end-effectors for physical/chemical sample collection
- Can serve as a mechanised night guard or search-and-rescue platform
- Useful as a LiDAR getting-started reference — industrial-grade LiDARs rarely ship with good documentation

## Disadvantages / Limitations

*(From the original paper)*

- LiDAR data is sent serially; control data cannot share the same channel simultaneously — requires a second ESP module
- The physical app is Android-only (this simulator resolves that by running in any browser)
- 3D LiDAR hardware is expensive; a cheaper 2D LiDAR reduces spatial accuracy
- 5-second sensor update loop may be too slow for fast-moving obstacles
- The external battery pack adds weight, requiring more powerful motors
- The ESP cannot fully process LiDAR data due to limited graphical and driver support

---

## Future Scope

*(From the original paper — all implemented in this simulator)*

- **Cost maps + A\* pathfinding** — autonomous navigation around obstacles (implemented via Auto-nav mode)
- **LiDAR reference code** — this project serves as a getting-started implementation for industrial LiDAR systems
- **Actuators / end-effectors** — pick up, carry, or place hazardous material in tight spaces
- **Remote exploration** — equip with temperature, humidity, and environmental sensors for data collection in inaccessible areas

---

## Conclusion

The Smart Rover identifies obstacles using an ultrasonic sensor coupled with an ESP8266 board, streaming distance and angular data to a webpage. The Arduino and 3D LiDAR together form a configurable detection bubble that alerts the operator when any foreign body crosses into it. LiDAR provides a precise 360° spatial view, enabling collision avoidance and spatial awareness independent of lighting or line of sight. This simulator brings the full system into the browser — no hardware required.

---

## Literature Review

| # | Paper | Key Contribution |
|---|---|---|
| [1] | Tajim Md. Niamat Ullah Akhund — *Remote Sensing IoT based Android Controlled Robot* | Android Bluetooth + L298N motor driver + DHT11 sensor + ESP8266 Wi-Fi cloud upload |
| [2] | Midhat Jdeed et al. — *Spiderino: A low-cost robot for swarm research* | 3D-printed adapter + Arduino + Wi-Fi for swarm robotics (~70 EUR) |
| [3] | Pranam R, Dr. Maheswaran C.P. — *Smart Surveillance Rover* | Node MCU + camera + temperature/humidity + gas sensor for defence surveillance |
| [4] | Shubham Choudhury et al. — *Autonomous Rover for Wildfire Extinguishing* | GPS + A* shortest path + ultrasonic obstacle avoidance + fire suppression |
| [5] | Satish Kumar Ojha et al. — *Navigating a terrain using Raspberry-Pi and node MCU* | Base Station + Rover dual-system for unmanned planetary/space missions |

---

*Vellore Institute of Technology · SENSE · ECE3001 · Microcontroller and Its Applications*
# smart-rover
