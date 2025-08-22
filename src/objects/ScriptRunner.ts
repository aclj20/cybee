import Phaser from 'phaser';
import type { Script, Step, Choice } from '../types/dialogue';

export default class ScriptRunner extends Phaser.Events.EventEmitter {
  private index = 0;
  constructor(private script: Script) {
    super();
  }

  current(): Step {
    return this.script[this.index];
  }

  pick(choice: Choice) {
    choice.onPick?.();
    if (typeof choice.next === 'number') {
      // special: very large next -> finish
      if (choice.next >= this.script.length) {
        this.emit('complete'); return;
      }
      this.index = choice.next;
    } else {
      this.index += 1;
    }
    if (this.index >= this.script.length) this.emit('complete');
    else this.emit('step', this.current(), this.index);
  }

  reset(script?: Script){
    if (script) this.script = script;
    this.index = 0;
    this.emit('step', this.current(), this.index);
  }
}
