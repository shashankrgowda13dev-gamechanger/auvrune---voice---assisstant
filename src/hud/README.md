# Neural Orb HUD Visualization

A WebGL2-based neural orb heads-up display that provides real-time interaction feedback.

## Features

- **Real-time Visualization**: Orb responds to AI activity and voice input
- **Color-coded States**: Different colors for listening, thinking, acting, idle states
- **Reactive Animation**: Orb pulses and changes based on system activity
- **Responsive Design**: Works on various screen sizes and resolutions

## Implementation

The HUD uses:
- **WebGL2** for 3D rendering
- **GLSL shaders** for orb effects and animations
- **React** component integration
- **Real-time data streaming** from the AI backend

## Screenshots

![Neural Orb HUD](hud-screenshot.png)

## Usage

The HUD automatically displays when the AI assistant is active:
- Shows current state (listening/thinking/acting)
- Pulsates during voice recognition
- Changes color based on task priority
- Fades when assistant is idle