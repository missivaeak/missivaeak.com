import { Item } from "./Item";

export type InstructionType = ["add", "move", "remove", "modify"][number];

export type Coordinates = {
  x: number;
  y: number
};

type InstructionMap = {
  add: AddInstruction & { type: 'add' };
  move: MoveInstruction & { type: 'move' };
  remove: RemoveInstruction & { type: 'remove' };
  modify: ModifyInstruction & { type: 'modify' };
}

export type Instruction<T extends InstructionType = InstructionType> = InstructionMap[T];

export type AddInstruction<T extends Item = Item> = {
  type: 'add';
  item: T;
};

export type MoveInstruction = {
  type: 'move';
  id: string;
  coordinates: Coordinates;
};

export type RemoveInstruction = {
  type: 'remove';
  id: string;
};

export type ModifyInstruction<T extends Item = Item> = {
  type: 'modify';
  item: T;
};
