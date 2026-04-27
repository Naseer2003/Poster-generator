import { Canvas, FabricObject, util } from 'fabric';
import { Command } from './core';

/**
 * Command for updating properties of one or more objects.
 * Stores original state for perfect restoration.
 */
export class UpdateObjectCommand implements Command {
  readonly name = 'Update Object';
  private originalProps: any[] = [];
  private newProps: any;
  private objects: FabricObject[];

  constructor(objects: FabricObject | FabricObject[], newProps: any) {
    this.objects = Array.isArray(objects) ? objects : [objects];
    this.newProps = newProps;
    
    // Save original state for undo
    this.originalProps = this.objects.map(obj => {
      const state: any = {};
      Object.keys(newProps).forEach(key => {
        state[key] = (obj as any)[key];
      });
      return state;
    });
  }

  async execute(canvas: Canvas) {
    this.objects.forEach(obj => {
      obj.set(this.newProps);
      obj.setCoords();
    });
    canvas.renderAll();
  }

  async undo(canvas: Canvas) {
    this.objects.forEach((obj, index) => {
      obj.set(this.originalProps[index]);
      obj.setCoords();
    });
    canvas.renderAll();
  }
}

/**
 * Command for adding an object to the canvas.
 */
export class AddObjectCommand implements Command {
  readonly name = 'Add Object';
  private object: FabricObject;

  constructor(object: FabricObject) {
    this.object = object;
  }

  async execute(canvas: Canvas) {
    canvas.add(this.object);
    canvas.setActiveObject(this.object);
    canvas.renderAll();
  }

  async undo(canvas: Canvas) {
    canvas.remove(this.object);
    canvas.discardActiveObject();
    canvas.renderAll();
  }
}

/**
 * Command for deleting objects.
 */
export class DeleteObjectCommand implements Command {
  readonly name = 'Delete Object';
  private objects: FabricObject[];

  constructor(objects: FabricObject | FabricObject[]) {
    this.objects = Array.isArray(objects) ? objects : [objects];
  }

  async execute(canvas: Canvas) {
    this.objects.forEach(obj => canvas.remove(obj));
    canvas.discardActiveObject();
    canvas.renderAll();
  }

  async undo(canvas: Canvas) {
    this.objects.forEach(obj => canvas.add(obj));
    canvas.renderAll();
  }
}
