import React, { useEffect, useRef } from 'react';
import Phaser from 'phaser';
import { socketService } from '../services/socketService';

interface GameCanvasProps {
  roomId: string;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({ roomId }) => {
  const gameRef = useRef<HTMLDivElement>(null);
  const phaserGame = useRef<Phaser.Game | null>(null);

  useEffect(() => {
    if (!gameRef.current) return;

    const socket = socketService.connect();

    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      width: 800,
      height: 600,
      parent: gameRef.current,
      physics: {
        default: 'arcade',
        arcade: {
          gravity: { x: 0, y: 0 },
          debug: false
        }
      },
      scene: {
        preload: preload,
        create: create,
        update: update
      },
      backgroundColor: '#050510'
    };

    let player: Phaser.Physics.Arcade.Image;
    const otherPlayers: Record<string, Phaser.Physics.Arcade.Image> = {};
    let cursors: Phaser.Types.Input.Keyboard.CursorKeys;

    function preload(this: Phaser.Scene) {
      this.load.setBaseURL('https://labs.phaser.io');
      this.load.image('ship', 'assets/sprites/ghost.png');
      this.load.image('enemy', 'assets/sprites/phaser-dude.png');
    }

    function create(this: Phaser.Scene) {
      // Background pattern
      const graphics = this.add.graphics();
      graphics.lineStyle(2, 0x06b6d4, 0.1);
      for (let i = 0; i < 800; i += 40) {
        graphics.moveTo(i, 0);
        graphics.lineTo(i, 600);
      }
      for (let j = 0; j < 600; j += 40) {
        graphics.moveTo(0, j);
        graphics.lineTo(800, j);
      }
      graphics.strokePath();

      player = this.physics.add.image(400, 300, 'ship');
      player.setCollideWorldBounds(true);
      player.setTint(0xec4899); // Pink for local player

      cursors = this.input.keyboard!.createCursorKeys();

      // Socket listeners
      socket?.emit('join-room', roomId);

      socket?.on('room-state', (state: any) => {
        Object.keys(state.players).forEach((id) => {
          if (id !== socket.id && !otherPlayers[id]) {
            const other = this.physics.add.image(state.players[id].x, state.players[id].y, 'enemy');
            other.setTint(0x06b6d4); // Cyan for others
            otherPlayers[id] = other;
          }
        });
      });

      socket?.on('player-moved', (data: { id: string; x: number; y: number }) => {
        if (otherPlayers[data.id]) {
          otherPlayers[data.id].setPosition(data.x, data.y);
        }
      });

      socket?.on('player-left', (id: string) => {
        if (otherPlayers[id]) {
          otherPlayers[id].destroy();
          delete otherPlayers[id];
        }
      });
    }

    function update(this: Phaser.Scene) {
      if (!player || !cursors) return;

      const speed = 300;
      let moved = false;

      player.setVelocity(0);

      if (cursors.left.isDown) {
        player.setVelocityX(-speed);
        moved = true;
      } else if (cursors.right.isDown) {
        player.setVelocityX(speed);
        moved = true;
      }

      if (cursors.up.isDown) {
        player.setVelocityY(-speed);
        moved = true;
      } else if (cursors.down.isDown) {
        player.setVelocityY(speed);
        moved = true;
      }

      if (moved) {
        socketService.sendMove(roomId, player.x, player.y);
      }
    }

    phaserGame.current = new Phaser.Game(config);

    return () => {
      phaserGame.current?.destroy(true);
      socket?.off('room-state');
      socket?.off('player-moved');
      socket?.off('player-left');
    };
  }, [roomId]);

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-black overflow-hidden game-container shadow-[inset_0_0_50px_rgba(0,0,0,0.8)]">
      <div ref={gameRef} id="phaser-game" className="w-full h-full max-w-[800px] max-h-[600px] border-x border-white/5" />
      
      {/* HUD Overlay */}
      <div className="absolute inset-0 pointer-events-none p-6 flex flex-col justify-between">
        <div className="flex justify-between items-start">
            <div className="flex flex-col gap-1">
                <div className="bg-pink-500 text-white text-[8px] font-black px-2 py-0.5 w-fit uppercase tracking-tighter">Live Session</div>
                <div className="text-xl font-black italic text-white neon-glow-pink uppercase tracking-tighter">Sector: {roomId}</div>
            </div>
            <div className="flex flex-col items-end gap-1">
                <div className="text-[10px] text-cyan-400 font-mono font-bold uppercase tracking-widest">Protocol: Active</div>
                <div className="text-2xl font-black italic text-cyan-400 neon-glow-cyan font-mono">00:42:15</div>
            </div>
        </div>

        <div className="flex justify-center items-end pb-4">
            <div className="flex gap-4 items-center">
                <div className="w-48 h-2 bg-gray-800 border border-white/10 p-0.5 rounded-sm">
                    <div className="h-full bg-cyan-400 w-[85%] shadow-[0_0_8px_rgba(6,182,212,0.8)]"></div>
                </div>
                <div className="text-[10px] font-black text-cyan-400 tracking-widest uppercase">Shield Capacity</div>
            </div>
        </div>
      </div>

      {/* Retro scanlines overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,2px_100%]"></div>
    </div>
  );
};
