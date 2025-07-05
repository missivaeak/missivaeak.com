"use client";

import { v4 } from "uuid";
import { Bus } from "../types/Bus";
import { Instruction, InstructionDirection } from "../types/Instruction";

export default function makeSocket(bus: Bus) {
  const hydrationQueries = ["item", "chat", "note"].map(query => ({ type: 'query', query }))
  let socket: WebSocket;

  const resend = setInterval(() => {
    try {
      const unsentInstructions: Instruction[] = JSON.parse(localStorage.getItem('unsentInstructions') ?? '[]');

      for (const unsetInstruction of unsentInstructions) {
        socket.send(JSON.stringify(unsetInstruction));
      }

      localStorage.removeItem('unsentInstructions');
    } catch (e) {
      console.error(e)
    }
  }, 1000);
  
  const connect = function() {
    const socket = new WebSocket('ws://localhost:8080')
    
    socket.addEventListener('open', onOpen)
    socket.addEventListener('close', onClose)

    return socket;
  }

  const onOpen = function(_: Event) {
    socket.addEventListener('message', onMessage)
    bus.off('instruction', onInstructionOffline);
    bus.on('instruction', onInstruction);
    bus.emit('connectionStatusUpdated', { online: true });
    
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

  const onInstructionOffline = function(instruction: Instruction, direction?: InstructionDirection) {
    if (direction !== "incoming") {
      const unsent: Instruction[] = JSON.parse(localStorage.getItem('unsentInstructions') ?? '[]');
      unsent.push(instruction);
      localStorage.setItem('unsentInstructions', JSON.stringify(unsent));
    }
  };

  const onInstruction = function(instruction: Instruction, direction?: InstructionDirection) {
    if (direction !== "incoming") {
      try {
        socket.send(JSON.stringify(instruction));
      } catch (e) {
        console.error("Error sending instruction to websocket server:", e);
        onInstructionOffline(instruction, direction);
      }
    }
  }

  const kill = function() {
    clearInterval(resend);
    bus.off('instruction', onInstruction);
    socket.removeEventListener('message', onMessage);
    socket.removeEventListener('open', onOpen); 
    socket.removeEventListener('close', onClose);
    socket.close();
  }

  const onClose = function(_: CloseEvent) {
    console.warn("Lost websocket connection, trying to reconnect...")
    
    bus.emit('connectionStatusUpdated', { online: false });
    bus.off('instruction', onInstruction);
    bus.on('instruction', onInstructionOffline);

    socket.close()
    socket = connect();
  }

  bus.on('instruction', onInstructionOffline);

  socket = connect();

  return { kill };
}