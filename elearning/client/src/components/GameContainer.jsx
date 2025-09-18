import React, { useEffect, useRef } from 'react';
import Phaser from 'phaser';

export default function GameContainer({ onScore }) {
  const containerRef = useRef(null);
  useEffect(()=>{
    let game;
    const config = {
      type: Phaser.AUTO, width: 320, height: 420, parent: containerRef.current,
      physics: { default: 'arcade' },
      scene: {
        preload() {
          this.load.image('basket', 'https://png.pngtree.com/png-clipart/20201229/ourmid/pngtree-daily-cartoon-basket-clipart-png-image_2667002.jpg');
          this.load.image('num', '/assets/num.png');
        },
        create() {
          this.player = this.physics.add.image(160, 380, 'basket').setImmovable(true);
          this.numbers = this.physics.add.group();
          this.input.keyboard.on('keydown-LEFT', ()=> this.player.x -= 10);
          this.input.keyboard.on('keydown-RIGHT', ()=> this.player.x += 10);
          this.time.addEvent({ delay: 900, loop: true, callback: () => {
            const x = Phaser.Math.Between(20,300);
            const n = this.numbers.create(x, 0, 'num').setVelocityY(120 + Phaser.Math.Between(0,80));
            n.setData('value', Phaser.Math.Between(1,99));
          }});
          this.physics.add.overlap(this.player, this.numbers, (p, n) => {
            const val = n.getData('value');
            onScore && onScore(val);
            n.destroy();
          });
        },
        update() {}
      }
    };
    game = new Phaser.Game(config);
    return ()=> { game.destroy(true); }
  }, [onScore]);

  return <div ref={containerRef} />;
}
