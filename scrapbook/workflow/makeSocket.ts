"use client";

import { v4 } from "uuid";
import { Bus } from "../types/Bus";
import { Instruction, InstructionDirection } from "../types/Instruction";

export default function makeSocket(bus: Bus) {
  const socket = new WebSocket('ws://localhost:8080');
  const hydrationQueries = ["item", "chat", "note"].map(query => ({ type: 'query', query }))
  
  const onOpen = function(_: Event) {
    socket.addEventListener('message', onMessage)
    bus.on('instruction', onInstruction);
    
    for (const query of hydrationQueries) {
      socket.send(JSON.stringify(query));
    }
  }

  const onMessage = async function(message: MessageEvent<string>) {
    let payload: Instruction;
    
    try {
      payload = JSON.parse(await message.data);
    } catch (outerError) {
      console.warn('Unrecognised websocket message, interpret as error message:', message.data)

      try {
        payload = {
          type: "chat.add",
          chatMessage: {
            id: v4(),
            from: "error",
            to: "",
            message: `Unrecognised websocket message: ${message.data}`
          }
        }
      } catch (innerError) {
        console.error(innerError, outerError);
        return;
      }
    }

    bus.emit('instruction', payload, "incoming");
  }

  const onInstruction = function(instruction: Instruction, direction?: InstructionDirection) {
    if (direction !== "incoming") {
      socket.send(JSON.stringify(instruction));
    }
  }
  
  const kill = function() {
    bus.off('instruction', onInstruction);
    socket.removeEventListener('message', onMessage);
    socket.removeEventListener('open', onOpen);
    socket.close();
  }

  socket.addEventListener('open', onOpen)

  return { kill };
}