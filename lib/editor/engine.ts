import { Canvas } from 'fabric';
import { CommandManager } from './commands/core';

export interface EditorPlugin {
  name: string;
  init(engine: EditorEngine): void;
  destroy?(): void;
}

/**
 * The core Editor Engine that orchestrates the canvas, commands, and plugins.
 * This is the "brain" of PosterGen Pro.
 */
export class EditorEngine {
  public canvas: Canvas;
  public commands: CommandManager;
  private plugins: Map<string, EditorPlugin> = new Map();

  constructor(canvas: Canvas, onStateChange: () => void) {
    this.canvas = canvas;
    this.commands = new CommandManager(canvas, onStateChange);
  }

  public registerPlugin(plugin: EditorPlugin) {
    if (this.plugins.has(plugin.name)) {
      console.warn(`Plugin ${plugin.name} is already registered.`);
      return;
    }
    plugin.init(this);
    this.plugins.set(plugin.name, plugin);
  }

  public getPlugin<T extends EditorPlugin>(name: string): T | undefined {
    return this.plugins.get(name) as T;
  }

  public dispose() {
    this.plugins.forEach(p => p.destroy?.());
    this.plugins.clear();
    this.canvas.dispose();
  }
}
