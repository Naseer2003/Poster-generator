import { Canvas } from 'fabric';

/**
 * Base Command interface for the PosterGen Pro command system.
 * Allows for robust undo/redo and tracking of state changes.
 */
export interface Command {
  readonly name: string;
  execute(canvas: Canvas): Promise<void>;
  undo(canvas: Canvas): Promise<void>;
}

/**
 * Command to manage the history stack and execute commands.
 */
export class CommandManager {
  private undoStack: Command[] = [];
  private redoStack: Command[] = [];
  private canvas: Canvas;
  private onStateChange: () => void;

  constructor(canvas: Canvas, onStateChange: () => void) {
    this.canvas = canvas;
    this.onStateChange = onStateChange;
  }

  async execute(command: Command) {
    await command.execute(this.canvas);
    this.undoStack.push(command);
    this.redoStack = []; // Clear redo stack on new action
    this.onStateChange();
  }

  async undo() {
    const command = this.undoStack.pop();
    if (command) {
      await command.undo(this.canvas);
      this.redoStack.push(command);
      this.onStateChange();
    }
  }

  async redo() {
    const command = this.redoStack.pop();
    if (command) {
      await command.execute(this.canvas);
      this.undoStack.push(command);
      this.onStateChange();
    }
  }

  get canUndo() { return this.undoStack.length > 0; }
  get canRedo() { return this.redoStack.length > 0; }
}
