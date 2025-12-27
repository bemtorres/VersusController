# VersusController

**VersusController** is a comprehensive arcade management system designed for managing and displaying fighting game tournaments. It features a dual-interface architecture: an **Admin Dashboard** for event organizers and a **Projector View** for the audience.

## Features

### 🎮 Arena Projection System
- **Dynamic Screens**: Seamlessly switch between Menu, Character Select, Versus, Fight, and Result screens.
- **High-Impact Visuals**: Built with Tailwind CSS for premium, arcade-style aesthetics with animations and effects.
- **Real-Time Updates**: Changes made in the Admin Dashboard are instantly reflected on the Projector View.

### 👥 Character & Player Management
- **Player Database**: Manage player profiles with nicknames and avatars.
- **Character System**: Create and manage game characters with three distinct poses:
    - **Presentation**: Displayed during character selection and versus screens.
    - **Combat**: Displayed during the fight.
    - **Winner**: Displayed on the result screen.
- **Image Support**: Upload and store images for characters and players (supports local file system storage in Electron).

### 🛠 Admin Dashboard
- **Battle Control**: Set up matches, select players, and control the flow of the event.
- **Live Preview**: Monitor the projector output directly from the dashboard.
- **Event Customization**: Update event names, logos, and backgrounds on the fly.
- **Simulator**: Launch a separate window to simulate the projector display (Electron only).

## Tech Stack

- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Database**: Dexie.js (IndexedDB wrapper)
- **Desktop Wrapper**: Electron
- **Icons**: Lucide React

## Project Structure

```
/
├── app/                  # Next.js App Router pages
├── components/           # React components
│   ├── admin/            # Admin Dashboard components
│   ├── arena/            # Projector View components
│   └── ui/               # Reusable UI components
├── electron/             # Electron main process files
├── lib/                  # Utilities, database, and store
├── public/               # Static assets (images, icons)
└── ...
```

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/versus-controller.git
   cd versus-controller
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

**Development Mode (Browser + Electron):**
```bash
npm run dev
```
This command runs both the Next.js development server and the Electron application concurrently.

**Build for Production:**
```bash
npm run build
```

## Usage Guide

1. **Launch the App**: Run `npm run dev`.
2. **Open Admin Dashboard**: The main window serves as the Admin Dashboard.
3. **Manage Characters**: Go to the "Characters" tab to add your game roster and upload their poses.
4. **Manage Players**: Go to the "Players DB" tab to register tournament participants.
5. **Start a Battle**:
    - Go to "Battle Control".
    - Select Player 1 and Player 2.
    - Click "START NEW BATTLE".
    - Use the "NEXT STAGE" button to progress through the match flow (Select -> Versus -> Fight).
    - In the "Fight" screen, use the "P1 WINS" or "P2 WINS" buttons to declare a winner.

## License

[MIT License](LICENSE)
